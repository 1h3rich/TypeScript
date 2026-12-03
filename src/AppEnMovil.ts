/*
    Para crear una app con TS, React Native y Three.js es necesario descargar distintas dependencias y configurar el proyecto adecuadamente. 
    A continuación, se describen los pasos generales para lograrlo:

    1. **Instalar Node.js y npm**: Asegúrate de tener Node.js y npm instalados en tu sistema. Puedes descargarlo desde [nodejs.org](https://nodejs.org/).

    2. **Crear un nuevo proyecto de React Native**: Utiliza el comando `npx react-native init NombreDeTuProyecto` para crear un nuevo proyecto de React Native.

    3. **Instalar TypeScript**: Dentro del directorio de tu proyecto, instala TypeScript y los tipos necesarios con el siguiente comando:
   
    npm install --save-dev typescript @types/react @types/react-native
    

    4. **Configurar TypeScript**: Crea un archivo `tsconfig.json` en la raíz del proyecto con la configuración básica para TypeScript. Un ejemplo de configuración podría ser:
    json
    {
        "compilerOptions": {
        "target": "ES2024",
        "module": "ESNext",
        "moduleResolution": "Bundler",
        "jsx": "react-native",
        "strict": true,
        "esModuleInterop": true,
        "skipLibCheck": true,
        "forceConsistentCasingInFileNames": true
        },
        "include": ["src "],
    "exclude": ["node_modules"]
    }


    5. ** Renombrar archivos a .ts y.tsx **: Cambia la extensión de tus archivos de JavaScript a TypeScript.Por ejemplo, renombra `App.js` a`App.tsx`.

    6. ** Instalar Three.js **: Instala Three.js y sus tipos con el siguiente comando:
    
    npm install three @types/three


    7. ** Configurar Three.js en React Native **: Dado que Three.js está diseñado para funcionar en navegadores, necesitarás un puente para usarlo en React Native.Puedes utilizar bibliotecas como `react-three-fiber` o `expo-three` para facilitar la integración.Instala `react-three-fiber` con:
    
    npm install @react-three / fiber


    8. ** Configurar el entorno de desarrollo **: Asegúrate de tener un emulador o dispositivo físico configurado para probar tu aplicación React Native.

    9. ** Escribir código TypeScript con Three.js **: Ahora puedes comenzar a escribir tu código en TypeScript utilizando Three.js dentro de tu proyecto React Native.
    Asegúrate de importar correctamente los módulos y utilizar las características de TypeScript, como tipos y interfaces, para mejorar la calidad del código.

    10. ** Compilar y ejecutar la aplicación **: Utiliza los comandos de React Native para compilar y ejecutar tu aplicación en el emulador o dispositivo físico:
        
        npx react - native run - android
        npx react - native run - ios
        

    Siguiendo estos pasos, podrás crear una aplicación móvil utilizando TypeScript, React Native y Three.js.
    Asegúrate de consultar la documentación oficial de cada herramienta para obtener más detalles y resolver cualquier problema que puedas encontrar durante el desarrollo. 
*/