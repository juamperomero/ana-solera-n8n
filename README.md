# Ana Solera (Versión TFG — n8n)

Asistente sumiller virtual On-Premise especializado en Vinos de Jerez (D.O. Jerez-Xérès-Sherry y Manzanilla-Sanlúcar de Barrameda), desarrollado originalmente como Trabajo de Fin de Grado mediante flujos visuales en **n8n**, búsqueda vectorial en **Qdrant**, memoria de sesión en **Redis** e inferencia local con **Ollama**.

> **Evolución del proyecto:** Este repositorio recoge la arquitectura original en n8n. Si buscas la versión refactorizada y modular en Python con agentes y enrutamiento determinista, visita **[ana-solera (Python + LangGraph + FastAPI)](https://github.com/juamperomero/ana-solera)**.

---

## Arquitectura y Stack Tecnológico

* **Orquestación visual (`workflows/`):**
  * `RAG-maridaje.json`: clasificación de intención e idioma, resolución de contexto anafórico, recuperación de ejemplos previos bien valorados y enrutamiento hacia agentes especializados (*Sumiller*, *Bodega*, *Chef* y *OTRO*) con traducción multilingüe.
  * `indexador.json`: pipeline de ingestión de PDFs mediante formularios web y fragmentación semántica estructurada hacia colecciones separadas (`ficha_completa`, `maridajes`, `recetas`).
  * `flujo-feedback.json`: captura de valoraciones (`like`, `dislike`, `neutral`) para retroalimentar la colección `good_answers` y registrar métricas opcionales.
* **Inferencia local (Ollama):** modelos locales (`qwen2.5:14b` para generación principal, `qwen2.5:7b` para clasificación y traducción, y `bge-m3` para embeddings multilingües).
* **Almacenamiento y memoria:** **Qdrant** (base de datos vectorial) y **Redis** (historial conversacional y seguimiento de entidad activa por sesión).
* **Frontend:** interfaz web estática en HTML, CSS y JavaScript desacoplada mediante archivo de configuración local.

---

## Despliegue Local con Docker

`docker-compose.yml` levanta los contenedores de `ollama`, `qdrant`, `n8n` y `redis` publicando los puertos únicamente en `127.0.0.1` para desarrollo local:

```bash``
docker compose up -d

Nota: Esta configuración está pensada exclusivamente para entorno local. Para un despliegue en servidor o producción, configura TLS/HTTPS, cookies seguras (N8N_SECURE_COOKIE=true), autenticación, firewall y gestión adecuada de secretos.

---

## Workflows de n8n

Los archivos de workflows/ se distribuyen como plantillas desactivadas y sin credenciales vinculadas:

    1. Accede a tu instancia local de n8n (http://127.0.0.1:5678) e importa los tres JSON desde workflows/.

    2. Crea y asigna las credenciales locales correspondientes (Ollama, Qdrant y Redis) en los nodos que lo requieran.

    3. Configura los webhooks, revisa los controles de acceso y ajusta CORS al dominio exacto desde el que sirvas el frontend.

    4. Activa los flujos únicamente tras completar estas comprobaciones.

--- 

## Configuración Local del Frontend

    1. Copia frontend/config.example.js como frontend/config.js.

    2. Completa las URLs de los webhooks locales de n8n y, si corresponde, el identificador de tenant o medición de analítica.

    3. Sirve la carpeta frontend/ con un servidor web local (por ejemplo, Live Server o python -m http.server).

frontend/config.js está excluido de Git. Todo lo que se incluya en el frontend es visible desde el navegador: no introduzcas contraseñas, tokens ni claves privadas en él. Si utilizas analítica con Measurement Protocol, guarda su api_secret únicamente en las variables o credenciales del servidor n8n.

---

## Datos y Derechos de Autor

El corpus documental original en PDF (fichas técnicas, maridajes y recetario) y el material fotográfico utilizado durante el desarrollo del TFG están excluidos de este repositorio por motivos de propiedad intelectual. Para probar la indexación, incorpora tus propios documentos en la carpeta local excluida (data/ o archivos_locales/) y ejecútalos a través del workflow indexador.json.

---