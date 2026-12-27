# HCE Docente · Hospital Río Claro

Aplicación web estática en español que simula la consulta de historias clínicas de un hospital ficticio. Contiene 20 pacientes inventados y 40 consultas. Su uso es exclusivamente docente y demostrativo.

## Estructura

```text
index.html                 Interfaz
styles.css                 Diseño responsive
app.js                     Búsqueda, navegación y presentación
data/pacientes.json        Historias clínicas editables
scripts/generar_pacientes.py  Fuente opcional para regenerar el JSON
```

## Ejecución local

El navegador necesita un servidor local para cargar el JSON mediante `fetch`. En la carpeta del proyecto, ejecuta una de estas opciones:

```bash
python -m http.server 8000
# o, en Windows con el lanzador de Python:
py -m http.server 8000
```

Después abre `http://localhost:8000` en el navegador. También puedes usar la extensión Live Server de VS Code. No abras `index.html` directamente como archivo local.

## Editar los datos

Edita `data/pacientes.json` con cualquier editor de texto. Cada paciente tiene un `id` único y un array `consultas`. La aplicación comprueba que haya exactamente 20 registros al cargar. Si modificas `scripts/generar_pacientes.py` y lo ejecutas, se sobrescribe el JSON: utilízalo solo si deseas regenerar el conjunto completo.

## Publicar gratis en GitHub Pages

1. Crea una cuenta en [GitHub](https://github.com/) si aún no la tienes e inicia sesión.
2. Pulsa **New repository** (o el botón **+** y **New repository**). Ponle, por ejemplo, `hce-docente`, elige **Public** y crea el repositorio. Si ya tienes estos archivos en tu equipo, no hace falta añadir un README inicial en GitHub.
3. Sube `index.html`, `styles.css`, `app.js`, la carpeta `data` con `pacientes.json` y `README.md`. La carpeta `scripts` es opcional para el funcionamiento de la web, pero conviene subirla para conservar la fuente de los datos. Mantén `index.html` en la raíz y `pacientes.json` dentro de `data`.
4. Desde la web de GitHub: entra en el repositorio, pulsa **Add file → Upload files**, arrastra los archivos y carpetas, y pulsa **Commit changes**. Comprueba que se conserva la estructura de carpetas.
5. Si prefieres Git, abre una terminal en esta carpeta y ejecuta:

   ```bash
   git init
   git add index.html styles.css app.js data/pacientes.json README.md scripts/generar_pacientes.py
   git commit -m "Crear HCE docente"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/hce-docente.git
   git push -u origin main
   ```

   Sustituye `TU_USUARIO` por tu nombre de usuario. GitHub puede pedirte iniciar sesión mediante el navegador. Si has elegido otro nombre de repositorio, úsalo también en la URL.
6. En GitHub, abre **Settings → Pages**. En **Build and deployment**, elige **Deploy from a branch**; selecciona la rama `main` y la carpeta `/ (root)`; pulsa **Save**.
7. Espera a que termine el despliegue. La URL será `https://TU_USUARIO.github.io/hce-docente/`. GitHub también la mostrará en **Settings → Pages**.
8. Para actualizar: modifica los archivos y vuelve a subirlos desde **Add file → Upload files**, o ejecuta `git add .`, `git commit -m "Actualizar web"` y `git push`. Pages publicará la nueva versión tras el siguiente despliegue.

Las rutas de la aplicación son relativas y funcionan desde la URL de un repositorio de GitHub Pages. No utiliza backend, autenticación ni servicios de pago.
