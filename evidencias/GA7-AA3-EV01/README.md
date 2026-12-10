# FarmersDevs - corrección GA7-220501096-AA3-EV01

Este paquete reúne tres módulos que comparten un catálogo de productos: el servicio web en Spring Boot con JPA/MySQL, el cliente JavaFX y el cliente Android con Retrofit. Las clases tienen comentarios y tambien incluyen validaciones. En `ESTADO_DE_VERIFICACION.txt` se explica qué partes se pudieron comprobar y cuáles quedan pendientes.

## Estructura

- `web`: entidad JPA, repositorio, servicio, controlador REST, configuración y pruebas H2.
- `desktop`: aplicación JavaFX que consulta el servicio por HTTP.
- `movil`: aplicación Android que consulta el servicio mediante Retrofit.
- `diseno`: documentos previos de diseño e interfaces del proyecto.
- `REPOSITORIO.txt`: dirección del repositorio de referencia y aclaración de publicación.

## Requisitos

JDK 17, Maven, MySQL, Android Studio con SDK 35 y Gradle compatible. Se requiere conexión a los repositorios de dependencias de Maven y Google. La aplicación móvil usa `10.0.2.2`, dirección del equipo anfitrión desde el emulador Android; en un dispositivo físico se debe configurar la dirección accesible del servidor.

## Servicio y base de datos

Crear la base de datos `farmersdevs` y configurar `DB_URL`, `DB_USER` y `DB_PASSWORD` según la instalación local. No se incluyen contraseñas reales. La configuración usa `spring.jpa.hibernate.ddl-auto=update`, apropiada para la práctica local, no para migraciones de producción. Desde `web`, ejecutar `mvn test` y después `mvn spring-boot:run`. El servicio ofrece `GET /api/productos` y `POST /api/productos`.

Ejemplo de cuerpo JSON: `{"nombre":"Papa criolla","categoria":"Verduras","precio":6500,"ciudad":"Tunja"}`. La entidad exige campos no vacíos y precio positivo.

## Escritorio y móvil

Con el servicio activo, desde `desktop` ejecutar `gradle run` o `mvn javafx:run`. En Android Studio abrir la carpeta `movil`, sincronizar Gradle y ejecutar `app` en un emulador. La conexión HTTP sin cifrado se permite solo para este laboratorio local; una aplicación publicada requiere HTTPS y configuración de seguridad apropiada.
