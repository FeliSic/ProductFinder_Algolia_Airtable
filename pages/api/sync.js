// api/sync.js
import { base, client } from "../../airtable_algolia.js";

export default async function handler(req, res) {
  try {
    const records = await base("ProductsTable")
      .select({ maxRecords: 100 })
      .all();

    const objects = records.map((record) => ({
      objectID: record.id,
      ...record.fields,
    }));

    // ✅ API nueva de Algolia v5 - necesita indexName
    await client.saveObjects({
      indexName: "ProductosAirtableIndex",
      objects: objects,
    });

    res
      .status(200)
      .json({ message: "Sincronización exitosa", count: objects.length });
  } catch (error) {
    console.error("Error al sincronizar:", error);
    res
      .status(500)
      .json({ message: "Error al sincronizar", error: error.message });
  }
}
