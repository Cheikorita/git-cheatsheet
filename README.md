# Git Cheat Sheet — Guía Visual e Interactiva de Comandos

Aplicación web desarrollada con **HTML5 semántico, CSS3 y JavaScript (Vanilla JS)** como chuleta de referencia rápida para el flujo de trabajo profesional con **Git** y **GitHub**.

Organiza los comandos esenciales por fases reales de desarrollo (configuración, ramas, sincronización remota y resolución de errores), e incluye buscador en tiempo real, filtro por categorías y copiado rápido al portapapeles.

## Estructura del proyecto

```text
git-cheatsheet/
├── index.html          # Página principal con tarjetas de comandos, filtro y buscador
├── atajos.html         # Segunda página con Conventional Commits y ciclo GitHub Flow
├── css/
│   └── styles.css      # Hoja de estilos responsive con tema oscuro
├── js/
│   └── app.js          # Lógica interactiva en JavaScript puro (copiar y filtrar)
├── .gitignore          # Exclusión de archivos del sistema y dependencias
└── README.md           # Documentación del proyecto
```

## Cómo visualizar el proyecto en local

1. Clona este repositorio en tu equipo:
   ```bash
   git clone <url-de-tu-repositorio>
   ```
2. Entra en la carpeta del proyecto y abre el archivo `index.html` directamente en tu navegador web preferido (o mediante la extensión *Live Server* en VS Code).

## Integración Continua (CI)

Este repositorio implementa un flujo automatizado mediante **GitHub Actions** (`.github/workflows/ci.yml`) que se ejecuta en cada apertura o actualización de un Pull Request hacia `main` y en cada push directo a `main`.

* **Trabajo:** `comprobar`
* **Validación:** Ejecuta `html-validate` sobre todos los archivos `.html` del proyecto para garantizar una estructura semántica limpia y sin errores de sintaxis antes de permitir cualquier mezcla en la rama principal.
