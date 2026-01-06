import { client } from "../../airtable_algolia.js";

export default async function handler(req, res) {
  // Obtener parámetros de la query con valores por defecto
  // q: término de búsqueda
  // limit: cantidad de resultados por página (default 10)
  // offset: desde qué resultado empezar (default 0)
  const { q, limit = 10, offset = 0 } = req.query;

  try {
    // Convertir limit y offset a enteros a través de la base 10 para evitar errores ya que  estás convirtiendo las cadenas a enteros en el sistema decimal, que es el más común y esperado en la mayoría de los casos.
    const parsedLimit = parseInt(limit, 10);
    const parsedOffset = parseInt(offset, 10);
    //parseInt(limit, 10): Convierte el valor de limit a un número entero en base 10. Esto asegura que cualquier valor que venga como cadena (por ejemplo, "10") se convierta correctamente a un número (10).
    //Importancia de la base: Usar 10 evita confusiones y errores, especialmente si el valor de entrada comienza con 0, ya que podría interpretarse como un número en base octal en algunas situaciones.

    // ✅ API nueva de Algolia v5 - necesita indexName
    const { hits, nbHits } = await client.searchSingleIndex({
      indexName: "ProductosAirtableIndex",
      searchParams: {
        query: q || "", // término de búsqueda
        hitsPerPage: parsedLimit,
        offset: parsedOffset,
      },
    });

    // Responder con los resultados y la info de paginación
    res.status(200).json({
      results: hits, // Resultados encontrados (array)
      pagination: {
        offset: parsedOffset, // Desde qué resultado se muestran
        limit: parsedLimit, // Cuántos resultados por página
        total: nbHits, // Total de resultados que coinciden con la búsqueda
      },
    });
  } catch (error) {
    // En caso de error, loguear y responder con status 500
    console.error("Error al buscar productos:", error);
    res.status(500).json({ message: "Error al buscar productos", error });
  }
}
