# Proyecto de Conditional Rendering y Components Composition - Módulo 6: Introducción a React

> En React, el 'Conditional Rendering' o renderizado condicional se refiere a la capacidad de mostrar o esconder componentes en la interfaz de usuario según ciertas condiciones. Esta es una característica fundamental en el desarrollo de aplicaciones interactivas, ya que permite modificar la interfaz dinámicamente en respuesta a eventos o estados. Por otro lado, la composición de componentes es un concepto fundamental en React que permite construir interfaces reutilizables y modulares,en lugar de crear componentes monolíticos y difíciles de mantener..

---

## 🔴 Objetivo del proyecto

El objetivo de este taller es que los estudiantes practiquen la renderización condicional y la composición de componentes en React creando un pequeño juego interactivo. Al final, el usuario podrá ingresar un número y recibir retroalimentación dinámica hasta acertar.

---

## Taller: Adivina el Número

En este workshop, crearemos un juego interactivo llamado "Adivina el Número". El juego generará un número aleatorio y el usuario deberá adivinarlo. Dependiendo de la respuesta del usuario, se mostrará un mensaje de éxito o una pista para seguir intentando. Utilizaremos **conditional rendering** para mostrar diferentes mensajes y **composición de componentes** para estructurar la interfaz de manera modular.

---

## Instrucciones para workshop/taller:

### 1. Configurar el Entorno de Desarrollo
- Asegúrate de tener Node.js instalado.
- Crea una nueva aplicación React con Vite:
  ```sh
  npm create vite@latest adivina-el-numero --template react
  ```
- Navega al directorio del proyecto e instala las dependencias:
  ```sh
  cd adivina-el-numero
  npm install
  ```
- Inicia el servidor de desarrollo:
  ```sh
  npm run dev
  ```

### 2. Crear la Estructura de Componentes
Crea una carpeta `components` dentro de `src/` y define los siguientes componentes:

- `Game`: Componente principal que maneja la lógica del juego.
- `InputNumber`: Un campo de entrada para que el usuario escriba su número.
- `Message`: Muestra pistas o mensajes de éxito.
- `RestartButton`: Permite reiniciar el juego.

### 3. Implementar la Lógica del Juego
- En el componente `Game`, genera un número aleatorio entre 1 y 100 cuando el juego comienza.
- Guarda el estado del número ingresado y la respuesta en `useState`.
- Compara el número ingresado con el generado y usa **renderización condicional** para mostrar:
  - "¡Correcto!" si el usuario acierta.
  - "El número es mayor" o "El número es menor" como pistas.

### 4. Implementar la Renderización Condicional
- En `Message`, recibe una prop con el mensaje adecuado según el estado del juego.
- Usa operadores ternarios o condiciones `if` para mostrar el mensaje correcto según el estado del juego.

### 5. Componer la Interfaz
- En `Game`, usa los componentes creados para mostrar la interfaz.
- `InputNumber` para capturar la entrada del usuario.
- `Message` para mostrar retroalimentación.
- `RestartButton` para reiniciar el juego generando un nuevo número aleatorio.

### 6. Probar y Mejorar la Experiencia
- Prueba el juego ingresando diferentes números.
- Ajusta el diseño agregando estilos con CSS.
- Agrega un contador de intentos si deseas ampliar la funcionalidad.

## Resultado Final Esperado
Al finalizar el workshop, los estudiantes tendrán un juego funcional donde podrán adivinar un número y recibir pistas hasta acertar. La interfaz estará compuesta por varios componentes reutilizables y utilizará renderización condicional para mostrar mensajes adecuados.