# Pokémon Trainer App

Aplicación desarrollada con Angular 19 que permite gestionar el perfil de un entrenador Pokémon.

## Tecnologías utilizadas

- Angular 19
- TypeScript
- PrimeNG
- Tailwind CSS
- RxJS
- npm

---

# Requisitos

Antes de ejecutar el proyecto asegúrate de tener instalado:

- Node.js 22 o superior
- npm 10 o superior
- Angular CLI

Verifica las versiones:

```bash
node -v
npm -v
ng version
```

Si no tienes Angular CLI instalado:

```bash
npm install -g @angular/cli
```

---

# Clonar el proyecto

```bash
git clone https://github.com/EduarRugamas/Pokemon-trainer.git
```

Entrar al proyecto:

```bash
cd pokemon-trainer
```

---

# Instalar dependencias

Ejecuta:

```bash
npm install
```

Este comando descargará todas las dependencias definidas en el archivo `package.json`.

---

# Configuración del entorno

Verifica que exista la carpeta:

```
src/environments/
```

con los archivos:

```
environment.ts
environment.development.ts
```

La aplicación consume una API, configura la URL correspondiente en el archivo del entorno.

Ejemplo:

```ts
export const environment = {
    production: true,
    urlBase: 'https://pokeapi.co/api',
    apiVersion: 'v2',
    apiPrefix: 'pokemon'
};
```

---

# Ejecutar la aplicación

Inicia el servidor de desarrollo:

```bash
ng serve
```

o

```bash
npm start
```

La aplicación estará disponible en:

```
http://localhost:4200
```

---

# Compilar para producción

```bash
ng build
```

Los archivos generados estarán en:

```
dist/
```

---

# Estructura principal

```
src/
│
├── app/
│   ├── pages/
│   └── components/
│   ├── wrapper/
│       ├── guard/
│       ├── interfaces/
│       ├── services/
│       ├── store/  
│
├── assets/
├── environments/
└── styles.css
```

---

# Scripts disponibles

| Comando | Descripción |
|----------|-------------|
| `npm install` | Instala las dependencias |
| `npm start` | Ejecuta la aplicación |
| `ng serve` | Inicia el servidor de desarrollo |
| `ng build` | Genera la versión de producción |

---

# Notas

- La aplicación se ejecuta por defecto en el puerto **4200**.
- Si existe un backend, este debe estar ejecutándose para que las funcionalidades que consumen la API funcionen correctamente.
- En caso de modificar las variables de entorno, reinicia el servidor de Angular.