import { type SchemaTypeDefinition } from "sanity";

import newsArticle from "./newsArticle";
import organization from "./organization";
import orgMember from "./orgMember";
import product from "./product";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [organization, orgMember, product, newsArticle],
};
