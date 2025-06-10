"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { FileUpload } from "@/components/ui/file-upload";
import {
  ChevronLeft,
  ChevronRight,
  User,
  Mail,
  Upload,
  CheckCircle,
  AlertCircle,
  Loader2,
  Clock,
} from "lucide-react";
import {
  personalInfoSchema,
  contactDetailsSchema,
  attachmentsSchema,
  validateStep,
  CONTACT_SUBJECTS,
  validateFile,
  type PersonalInfoFormData,
  type ContactDetailsFormData,
  type AttachmentsFormData,
} from "@/lib/validations/contact";
import { ContactSubject } from "@/types/oia";
import { toast } from "sonner";

type FormStep = 1 | 2 | 3;

interface ContactFormData
  extends PersonalInfoFormData,
    ContactDetailsFormData,
    AttachmentsFormData {}

interface FileWithPreview extends File {
  preview?: string;
  id: string;
  uploadProgress?: number;
  uploadStatus?: "pending" | "uploading" | "success" | "error";
  errorMessage?: string;
  sanityAsset?: {
    _id: string;
    url: string;
    originalFilename: string;
    size: number;
    mimeType: string;
  };
}

const STEPS = [
  {
    id: 1 as FormStep,
    title: "Informations personnelles",
    description: "Vos coordonnées de base",
    icon: User,
    schema: personalInfoSchema,
  },
  {
    id: 2 as FormStep,
    title: "Détails du contact",
    description: "Votre message et sujet",
    icon: Mail,
    schema: contactDetailsSchema,
  },
  {
    id: 3 as FormStep,
    title: "Pièces jointes",
    description: "Documents et confirmation",
    icon: Upload,
    schema: attachmentsSchema,
  },
];

export function ContactForm() {
  const [currentStep, setCurrentStep] = useState<FormStep>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<FileWithPreview[]>([]);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const form = useForm<ContactFormData>({
    mode: "onChange",
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      organization: "",
      subject: undefined,
      message: "",
      acceptTerms: false,
      acceptNewsletter: false,
      honeypot: "",
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    setValue,
    watch,
    trigger,
  } = form;

  const watchedValues = watch();

  const handleNext = async () => {
    // Validate current step manually
    const currentData = form.getValues();
    const validation = validateStep(currentStep, currentData);

    if (validation.success && currentStep < 3) {
      setCurrentStep(prev => (prev + 1) as FormStep);
      form.clearErrors();
      setSubmitError(null);
    } else if (!validation.success) {
      // Set errors from validation
      validation.error?.issues.forEach(issue => {
        form.setError(issue.path[0] as keyof ContactFormData, {
          message: issue.message,
        });
      });
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => (prev - 1) as FormStep);
      form.clearErrors();
      setSubmitError(null);
    }
  };

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      // Vérifier que tous les fichiers sont uploadés avec succès
      const pendingFiles = uploadedFiles.filter(
        file =>
          file.uploadStatus === "uploading" || file.uploadStatus === "pending"
      );

      if (pendingFiles.length > 0) {
        throw new Error(
          "Veuillez attendre que tous les fichiers soient uploadés."
        );
      }

      const failedFiles = uploadedFiles.filter(
        file => file.uploadStatus === "error"
      );

      if (failedFiles.length > 0) {
        throw new Error(
          "Certains fichiers n'ont pas pu être uploadés. Veuillez les supprimer ou réessayer."
        );
      }

      // Préparer les données pour l'API
      const formData = {
        ...data,
        attachments: uploadedFiles.filter(
          file => file.uploadStatus === "success"
        ),
      };

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        if (response.status === 429) {
          // Rate limiting
          const retryAfter = response.headers.get("Retry-After");
          const minutes = retryAfter
            ? Math.ceil(parseInt(retryAfter) / 60)
            : 15;

          setSubmitError(
            `Trop de tentatives d'envoi. Veuillez réessayer dans ${minutes} minutes.`
          );

          toast.error("Limite de requêtes atteinte", {
            description: `Veuillez patienter ${minutes} minutes avant de réessayer.`,
            icon: <Clock className="h-4 w-4" />,
          });
        } else if (response.status === 400) {
          setSubmitError(result.message || "Données invalides");
          toast.error("Erreur de validation", {
            description: result.message || "Veuillez vérifier vos données.",
          });
        } else {
          throw new Error(result.message || "Erreur lors de l'envoi");
        }
        return;
      }

      console.log("Message envoyé avec succès:", result);
      setIsSubmitted(true);

      toast.success("Message envoyé avec succès !", {
        description: "Nous vous répondrons dans les plus brefs délais.",
        icon: <CheckCircle className="h-4 w-4" />,
      });
    } catch (error) {
      console.error("Erreur lors de l'envoi:", error);
      const errorMessage =
        error instanceof Error ? error.message : "Erreur inconnue";
      setSubmitError(
        "Une erreur s'est produite lors de l'envoi. Veuillez réessayer."
      );

      toast.error("Erreur d'envoi", {
        description: "Une erreur s'est produite. Veuillez réessayer.",
        icon: <AlertCircle className="h-4 w-4" />,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const getStepProgress = () => {
    return (currentStep / STEPS.length) * 100;
  };

  const resetForm = () => {
    setIsSubmitted(false);
    setCurrentStep(1);
    setSubmitError(null);
    form.reset();
    setUploadedFiles([]);

    toast.info("Formulaire réinitialisé", {
      description: "Vous pouvez maintenant envoyer un nouveau message.",
    });
  };

  if (isSubmitted) {
    return (
      <Card className="border-0 shadow-lg">
        <CardContent className="p-8 text-center">
          <div className="mb-6">
            <CheckCircle className="mx-auto h-16 w-16 text-green-600" />
          </div>
          <h3 className="mb-4 text-2xl font-semibold text-gray-900">
            Message envoyé avec succès !
          </h3>
          <p className="mb-6 text-gray-600">
            Nous avons bien reçu votre message et vous répondrons dans les plus
            brefs délais.
          </p>
          <Button onClick={resetForm} variant="outline">
            Envoyer un autre message
          </Button>
        </CardContent>
      </Card>
    );
  }

  const CurrentStepIcon = STEPS[currentStep - 1].icon;

  return (
    <Card className="border-0 shadow-lg">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-green-100 p-2">
              <CurrentStepIcon className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <CardTitle className="text-lg">
                {STEPS[currentStep - 1].title}
              </CardTitle>
              <p className="text-sm text-gray-600">
                {STEPS[currentStep - 1].description}
              </p>
            </div>
          </div>
          <Badge variant="outline">
            Étape {currentStep} sur {STEPS.length}
          </Badge>
        </div>

        {/* Progress bar */}
        <div className="mt-4">
          <Progress value={getStepProgress()} className="h-2" />
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Error Message */}
        {submitError && (
          <div className="rounded-lg border border-red-200 bg-red-50 p-4">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 text-red-600" />
              <p className="text-sm font-medium text-red-800">Erreur</p>
            </div>
            <p className="mt-1 text-sm text-red-700">{submitError}</p>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Honeypot field for anti-spam */}
          <input
            {...register("honeypot")}
            type="text"
            style={{ display: "none" }}
            tabIndex={-1}
            autoComplete="off"
          />

          {/* Step 1: Personal Information */}
          {currentStep === 1 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="firstName">
                    Prénom <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="firstName"
                    {...register("firstName")}
                    placeholder="Votre prénom"
                    className={errors.firstName ? "border-red-500" : ""}
                  />
                  {errors.firstName && (
                    <p className="text-sm text-red-500">
                      {errors.firstName.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="lastName">
                    Nom <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="lastName"
                    {...register("lastName")}
                    placeholder="Votre nom"
                    className={errors.lastName ? "border-red-500" : ""}
                  />
                  {errors.lastName && (
                    <p className="text-sm text-red-500">
                      {errors.lastName.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">
                  Email <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="email"
                  type="email"
                  {...register("email")}
                  placeholder="votre.email@exemple.com"
                  className={errors.email ? "border-red-500" : ""}
                />
                {errors.email && (
                  <p className="text-sm text-red-500">{errors.email.message}</p>
                )}
              </div>
            </div>
          )}

          {/* Step 2: Contact Details */}
          {currentStep === 2 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="phone">Téléphone</Label>
                  <Input
                    id="phone"
                    {...register("phone")}
                    placeholder="+225 XX XX XX XX XX"
                    className={errors.phone ? "border-red-500" : ""}
                  />
                  {errors.phone && (
                    <p className="text-sm text-red-500">
                      {errors.phone.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="organization">Organisation</Label>
                  <Input
                    id="organization"
                    {...register("organization")}
                    placeholder="Nom de votre organisation"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="subject">
                  Sujet <span className="text-red-500">*</span>
                </Label>
                <Select
                  onValueChange={value =>
                    setValue("subject", value as ContactSubject)
                  }
                >
                  <SelectTrigger
                    className={errors.subject ? "border-red-500" : ""}
                  >
                    <SelectValue placeholder="Sélectionnez un sujet" />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(CONTACT_SUBJECTS).map(([key, label]) => (
                      <SelectItem key={key} value={key}>
                        {label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.subject && (
                  <p className="text-sm text-red-500">
                    {errors.subject.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">
                  Message <span className="text-red-500">*</span>
                </Label>
                <Textarea
                  id="message"
                  {...register("message")}
                  placeholder="Décrivez votre demande en détail..."
                  rows={5}
                  className={errors.message ? "border-red-500" : ""}
                />
                {errors.message && (
                  <p className="text-sm text-red-500">
                    {errors.message.message}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Step 3: Attachments and Confirmation */}
          {currentStep === 3 && (
            <div className="space-y-6">
              {/* File Upload */}
              <div className="space-y-4">
                <Label>Pièces jointes (optionnel)</Label>
                <FileUpload
                  files={uploadedFiles}
                  onFilesChange={setUploadedFiles}
                  maxFiles={3}
                />
              </div>

              {/* Terms and Newsletter */}
              <div className="space-y-4">
                <div className="flex items-start space-x-2">
                  <Checkbox
                    id="acceptTerms"
                    checked={watchedValues.acceptTerms}
                    onCheckedChange={checked =>
                      setValue("acceptTerms", checked as boolean)
                    }
                  />
                  <Label htmlFor="acceptTerms" className="text-sm">
                    J'accepte les{" "}
                    <a href="#" className="text-green-600 hover:underline">
                      conditions d'utilisation
                    </a>{" "}
                    et la{" "}
                    <a href="#" className="text-green-600 hover:underline">
                      politique de confidentialité
                    </a>{" "}
                    <span className="text-red-500">*</span>
                  </Label>
                </div>
                {errors.acceptTerms && (
                  <p className="text-sm text-red-500">
                    {errors.acceptTerms.message}
                  </p>
                )}

                <div className="flex items-start space-x-2">
                  <Checkbox
                    id="acceptNewsletter"
                    checked={watchedValues.acceptNewsletter}
                    onCheckedChange={checked =>
                      setValue("acceptNewsletter", checked as boolean)
                    }
                  />
                  <Label htmlFor="acceptNewsletter" className="text-sm">
                    Je souhaite recevoir la newsletter d'OIA RIZ avec les
                    dernières actualités et offres
                  </Label>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between pt-6">
            <Button
              type="button"
              variant="outline"
              onClick={handlePrevious}
              disabled={currentStep === 1}
              className="flex items-center gap-2"
            >
              <ChevronLeft className="h-4 w-4" />
              Précédent
            </Button>

            {currentStep < 3 ? (
              <Button
                type="button"
                onClick={handleNext}
                disabled={!isValid}
                className="flex items-center gap-2 bg-green-600 hover:bg-green-700"
              >
                Suivant
                <ChevronRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button
                type="submit"
                disabled={!isValid || isSubmitting}
                className="flex items-center gap-2 bg-green-600 hover:bg-green-700"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Envoi en cours...
                  </>
                ) : (
                  <>
                    Envoyer le message
                    <CheckCircle className="h-4 w-4" />
                  </>
                )}
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
