# Pasos Realizados del Proyecto
1. Se descargó el modelo del repositorio oficial  
https://github.com/GantMan/learn-tfjs/tree/master/chapter5  
2. Se accedió al directorio chapter5/web/web-ttt-model/static/model, y se han descargado los siguientes archivos.
-ttt_model.json
-ttt_model.wheights.bin
3. Luego se descargó el archivo index.js, situado en el directorio chapter5/web/web-ttt-model/src/index.js, donde se encuentra la logica para el entrenamiento del modelo.  
4. Se procedió entonces, a desarrollar lógica para poder utilizar las predicciones que realiza el modelo para poder crear el juego.  
5. Se procedió a editar el archivo index.html para que se muestre en pantalla una grilla donde se desarrolla el juego, y se hizo la conexión entre lógica e interfaz de usuario.  
6. Los archivos anteriores (ttt_model.json y ttt_model.wheights.bin) se colocaron dentro de un directorio en la raiz del proyecto, con el nombre de model.
7. Toda el proyecto, se movió luego al directorio correspondiente al servidor web apache, en mi caso, en el directorio /srv/http/tic-tac-toe-ia de mi computadora.  
8. se accedió a la siguiente url para poder utilizar el modelo realizado http://localhost/tic-tac-toe-ia/index.html.

---

# Instrucciones para la Utilizacion del Repositorio
1. Clomar el repositorio con el comando
```bash
git clone https://github.com/matu-8/seminario-juego-tatetiIA.git
```
2. Colocar el directorio del proyecto dentro de un servidor web como apache.
 - Si se encuentra en windows, coloque la carpeta del proyecto dentro del directorio: C:\xampp\htdocs\.  
 - Si se encuentra en linux, el directorio donde apache lee los archivos suele ser /var/www/html/.  
 3. Acceder mediante la siguiente ruta: http://localhost/ruta-del-archivo-index.html.  
