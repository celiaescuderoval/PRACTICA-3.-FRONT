# PRÁCTICA 3 - FRONT
En esta práctica he creado una aplicación con Next.js y TypeScript que obtiene información de productos utilizando la API pública DummyJSON.
La aplicación muestra un catálogo de productos con su imagen, título, categoría, precio...
Además, incluye un buscador que permite filtrar los productos por título o categoría.
Cuando se pulsa sobre un producto, se navega a una página de detalle dinámica donde se muestra información más completa del producto seleccionado.


# COMANDOS
Los comandos necesarios son los siguientes: 
  - Comando para instalar todas las dependencias necesarias: npm install
  - Comando para poder arrancar el proyecto: npm run dev


# CREACIÓN DEL PROYECTO
1. Ir a la carpeta donde quiero crear el proyecto (por ejemplo, Escritorio): cd Escritorio
2. Crear el proyecto con Next.js: npx create-next-app@latest practica3
3. Elegir las diferentes opciones cuando lo pida
4. Instalar las dependencias y ejecutar el proyecto: Puesto en el apartado anterior de COMANDOS
5. Instalar Axios para poder hacer peticiones a la API: npm install axios
6. Ejecutar el proyecto con npm run dev. Una vez ejecutado, se abrirá en http://localhost:3000 


# FUNCIONAMIENTO GENERAL 
  - Al iniciar la aplicación, se cargan todos los productos desde la API.
  - Los productos se muestran en un grid con imagen, título, categoría y precio.
  - El usuario puede escribir en el buscador para filtrar productos.
  - Al pulsar sobre un producto, se accede a una página de detalle.
  - En la página de detalle se muestra más información del producto.
  - Hay un botón “Volver” para regresar al catálogo.


# ESTRUCTURA DEL PROYECTO Y EXPLICACIÓN
## lib/api/axios.ts
En este archivo he configurado la conexión con la API utilizando Axios.
Aquí se define la URL base de la API DummyJSON para poder realizar las peticiones.


## lib/api/products.ts
En este archivo he creado las funciones que hacen las peticiones a la API.
Funciones principales:
- getProducts(): Obtiene todos los productos
- getProductById(id): Obtiene un producto concreto


## types/product.ts
Aquí defino la estructura de un producto usando TypeScript.
Esto permite saber qué propiedades tiene cada producto.


## types/index.ts
Este archivo sirve para exportar los tipos y poder usarlos en todo el proyecto.


## components/SectionContainer.tsx
Este componente es un contenedor que recibe children.
Se usa para definir una estructura común con bordes, padding y sombra.


## components/CardWrapper.tsx
Este componente es un wrapper para las tarjetas de producto.
Recibe children y aplica el estilo de caja.


## components/ProductCard.tsx
Este componente muestra un producto individual.
Recibe un product por props y muestra:
  - Imagen
  - Título
  - Categoría
  - Precio
  - Botón de detalle
También usa router.push para navegar a la página dinámica.


## components/ProductGrid.tsx
Este componente muestra la lista de productos.
Recibe un array de productos y los pinta usando map().


## components/SearchBar.tsx
Este componente contiene el buscador.
Tiene un input donde el usuario puede escribir para buscar productos.
Recibe setSearchQuery por props para poder cambiar el texto de búsqueda desde la página principal.
Cada vez que se escribe algo, se actualiza el estado y se filtran los productos.


## app/product/[id]/page.tsx
Esta es la página de detalle del producto.
Se usa useParams para obtener el id.
Después se llama a getProductById().
Se muestra:
  - Título
  - Imagen con botones izquierda/derecha
  - Precio
  - Stock
  - Categoría
  - Marca
  - Valoración
  - Peso
  - Dimensiones
  - Descripción
También hay un botón Volver usando router.push.


## app/page.tsx
Este archivo corresponde a la página principal de la aplicación.
En él se cargan los productos desde la API mediante getProducts, se guarda el estado de búsqueda en searchQuery y se filtra la lista de productos en función del título o la categoría.
Además, se utilizan los componentes SearchBar, ProductGrid y SectionContainer para estructurar la interfaz.


## app/globals.css
En este archivo he definido los estilos generales de toda la aplicación.
Aquí se da estilo al fondo de la página, al buscador, a los botones, al grid de productos y a las tarjetas.
También se han añadido estilos para la página de detalle, la galería de imágenes y los bloques de información.
Además, incluye diseño responsive para que la aplicación se adapte mejor a pantallas más pequeñas. 
