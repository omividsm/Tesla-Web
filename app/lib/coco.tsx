import { Cocobase } from "cocobase";

const db = new Cocobase({
    apiKey: process.env.NEXT_PUBLIC_COCOBASE_API_KEY,
    projectId: process.env.NEXT_PUBLIC_COCOBASE_PROJECT_ID,
});
export default db;  