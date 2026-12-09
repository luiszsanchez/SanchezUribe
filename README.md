# SanchezUribe — Reserva de cubículos de estudio

Proyecto académico de Programación web creado con `npm create vite@latest sanchezuribe -- --template react`. Usa React, JavaScript y Firebase Firestore.

## Ejecutar

Requiere Node.js 22.12 o superior.

```bash
npm install
npm run dev
```

Abre la dirección que aparece en la terminal (normalmente http://localhost:5173).

## Firebase ya conectado

La entrega ya usa el proyecto biblioteca-sanchezuribe y tiene cubículos precargados. El profesor solo necesita ejecutar npm install y npm run dev. La configuración pública web está incluida en src/firebase/config.js; no necesita contraseñas ni acceso a la consola. Puede crear una reserva de prueba desde el formulario. Las reservas no son consultables desde la web.

### Opcional: conectar tu propia base de datos

1. Entra a https://console.firebase.google.com/ con tu cuenta de Google.
2. Crea un proyecto, por ejemplo `biblioteca-sanchezuribe`. Analytics es opcional.
3. En la descripción general, agrega una aplicación web con el botón `</>`.
4. Copia los valores del objeto `firebaseConfig`.
5. Copia `.env.example` a `.env.local` y completa las variables:
   - `apiKey` → `VITE_FIREBASE_API_KEY`
   - `authDomain` → `VITE_FIREBASE_AUTH_DOMAIN`
   - `projectId` → `VITE_FIREBASE_PROJECT_ID`
   - `storageBucket` → `VITE_FIREBASE_STORAGE_BUCKET`
   - `messagingSenderId` → `VITE_FIREBASE_MESSAGING_SENDER_ID`
   - `appId` → `VITE_FIREBASE_APP_ID`
6. En Compilación / Build → Firestore Database, crea una base de datos Standard, en modo producción.
7. En Reglas pega el contenido de `firestore.rules` y pulsa Publicar. Son reglas para la demostración académica: permiten consultar cubículos y crear reservas con campos validados; no permiten leer reservas desde la web. Para uso público real se debe agregar autenticación y protección contra abuso.
8. En Datos crea manualmente la colección `cubiculos` con estos documentos (el ID puede ser automático):

| numero (string) | capacidad (number) | piso (string) |
| --- | --- | --- |
| Cubículo A-01 | 1 | Primer piso |
| Cubículo A-02 | 2 | Primer piso |
| Cubículo B-03 | 4 | Segundo piso |
| Cubículo B-04 | 6 | Segundo piso |

Selecciona **number** para capacidad, no string.

9. Reinicia `npm run dev` después de completar `.env.local`.
10. Selecciona un cubículo, completa nombre, franja y motivo, y pulsa Confirmar reserva. En la consola de Firebase comprueba el nuevo documento en `reservas_biblioteca`. Esa colección se crea con la primera reserva.

La entrega consulta datos reales de Firestore; los guardados se confirman después de completar addDoc.

## Estructura y explicación para sustentar

- `src/firebase/config.js`: inicializa Firebase y exporta `db`, la instancia obtenida con `getFirestore`. Incluye la configuración pública de la entrega y permite reemplazarla con variables de entorno.
- `src/components/ListaCubiculos.jsx`: dentro de `useEffect` consulta `getDocs(collection(db, 'cubiculos'))`, almacena los documentos en estado y muestra tarjetas con número, piso, capacidad y botón Reservar espacio.
- `src/App.jsx`: mantiene el cubículo seleccionado con `useState`. Pasa `onSeleccionar` a la lista y `cubiculo` al formulario mediante props.
- `src/components/FormularioReserva.jsx`: recibe el cubículo mediante props, valida el formulario y usa `addDoc` para guardar en `reservas_biblioteca` los campos `cubiculoNumero`, `nombreEstudiante`, `franjaHoraria` y `motivo`.
- Se incluyen estados de carga, colección vacía, error y confirmación; el formulario se desactiva si no hay selección o durante el guardado.
- El alcance corresponde a la consigna: no administra fechas ni comprueba reservas superpuestas.

Flujo: Firestore `cubiculos` → ListaCubiculos → selección en App → FormularioReserva → Firestore `reservas_biblioteca`.

## Comprobar

```bash
npm run lint
npm run build
```

Prueba manual: cargar los 4 espacios, elegir uno, verificar sus datos en el formulario, intentar enviar vacío, registrar datos válidos y comprobar en Firebase los cuatro campos del documento. La compilación no sustituye esta prueba de conexión real.

## Repositorio de entrega

https://github.com/luiszsanchez/SanchezUribe

### Referencia para subir una copia

Crea un repositorio vacío llamado **SanchezUribe**, sin README inicial, en https://github.com/new . Luego, desde esta carpeta:

```bash
git init -b main
git add .
git commit -m "Proyecto de reservas de biblioteca con React y Firebase"
git remote add origin https://github.com/luiszsanchez/SanchezUribe.git
git push -u origin main
```

No se suben `.env.local`, `node_modules` ni `dist`. La configuración pública web de Firebase no reemplaza las reglas de seguridad; nunca agregues claves privadas de cuentas de servicio.

Documentación de referencia: [Vite](https://vite.dev/guide/) y [Firebase Firestore](https://firebase.google.com/docs/firestore/quickstart).


## Verificación de la entrega

El 9 de diciembre de 2026 se verificó la lectura real de tres cubículos (A-01, A-02 y B-03) precargados manualmente en Firebase y el guardado de una reserva desde React. Se comprobó en la consola de Firestore el documento de reservas_biblioteca con los cuatro campos exigidos. El cubículo B-04 de la tabla es un ejemplo adicional opcional. La revisión de sintaxis y la compilación también pasan.

Para el profesor: clone este repositorio, ejecute npm install y npm run dev, abra la dirección local indicada y pruebe una reserva. No necesita crear un proyecto Firebase ni compartir contraseñas. El enlace del repositorio permite revisar el código; no es una dirección de alojamiento de la aplicación.

