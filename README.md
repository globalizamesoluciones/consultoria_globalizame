# SolutechIA Consultant App

Aplicación de consultoría automatizada impulsada por Inteligencia Artificial (Gemini).

## Requisitos

- Node.js 18+
- Clave de API de Google Gemini

## Instalación Local

1.  Clonar el repositorio.
2.  Instalar dependencias:
    ```bash
    npm install
    ```
3.  Crear un archivo `.env.local` en la raíz (puedes copiar el ejemplo si existe, o crear uno nuevo):
    ```env
    GEMINI_API_KEY=tu_clave_api_aqui
    ```
4.  Iniciar el servidor de desarrollo:
    ```bash
    npm run dev
    ```

## Despliegue en Producción

Esta aplicación está configurada para desplegarse fácilmente en **Netlify** o **Vercel**.

### Vercel (Recomendado)

1.  Instala Vercel CLI o conecta tu repositorio de GitHub en el dashboard de Vercel.
2.  Importa el proyecto.
3.  En la configuración del proyecto ("Environment Variables"), añade la siguiente variable:
    -   `GEMINI_API_KEY`: Tu clave de API de Google Gemini.
4.  Despliega. Vercel detectará automáticamente la configuración (`vite` y `vercel.json`).

### Netlify

1.  Arrastra la carpeta `dist` (después de ejecutar `npm run build`) o conecta tu repositorio GitHub.
2.  En "Site settings" > "Build & deploy" > "Environment", añade la variable:
    -   ``: Tu clave de API de Google Gemini.
3.  El archivo `netlify.toml` incluido ya configura las redirecciones necesarias para la SPA.

## Estructura del Proyecto

-   `/components`: Componentes de React (Interfaz de Chat, Voz, Gráficos).
-   `/hooks`: Lógica de negocio encapsulada (`useChat`, `useLiveSession`).
-   `/services`: Integración con Gemini AI y Webhooks.
-   `/utils`: Utilidades para audio y texto.
-   `config.ts`: Configuración centralizada de la app.
