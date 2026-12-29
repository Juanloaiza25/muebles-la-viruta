<p align="center"><img src="juan/icono.png" width="96" alt="Logo de Píxel Tinto, una taza hecha de píxeles"></p>
<h1 align="center">Píxel Tinto</h1>
<p align="center">Estudio de diseño web en Pereira, Colombia.<br><a href="https://paginas-juanloaiza.vercel.app/">Ver el estudio</a> · <a href="https://paginas-juanloaiza.vercel.app/ejemplos">Ver los ejemplos</a> · <a href="https://wa.me/573128110894">Escribir por WhatsApp</a></p>

[![Portada de Píxel Tinto: ¿Cómo quiere que se vea su negocio?](juan/og.jpg)](https://paginas-juanloaiza.vercel.app/)

Este repositorio tiene la página del estudio y diez páginas de ejemplo, cada una para un tipo de negocio y con su propio estilo. En todas, el cliente escoge lo que quiere y el pedido, la cita o la reserva sale escrito para WhatsApp.

## Los diez ejemplos

Los negocios, sus datos y sus precios son inventados.

<table>
<tr><td width="50%" valign="top"><a href="https://paginas-juanloaiza.vercel.app/odontologia"><img src="juan/e-odontologia.jpg" alt="Consultorio Alba, odontología"></a><br><b><a href="https://paginas-juanloaiza.vercel.app/odontologia">Consultorio Alba</a></b><br>Odontología · estilo tipo iPhone<br>El paciente cuenta qué le pasa, escoge día y hora y pide la cita.</td><td width="50%" valign="top"><a href="https://paginas-juanloaiza.vercel.app/inmobiliaria"><img src="juan/e-inmobiliaria.jpg" alt="Quinto Piso, inmobiliaria"></a><br><b><a href="https://paginas-juanloaiza.vercel.app/inmobiliaria">Quinto Piso</a></b><br>Inmobiliaria · estilo moderno<br>Cada ventana del edificio es un apartamento, con plano a escala para probar los muebles.</td></tr>
<tr><td width="50%" valign="top"><a href="https://paginas-juanloaiza.vercel.app/muebles"><img src="juan/e-muebles.jpg" alt="Muebles La Viruta, muebles"></a><br><b><a href="https://paginas-juanloaiza.vercel.app/muebles">Muebles La Viruta</a></b><br>Muebles · estilo minimalista<br>Clósets, cocinas y bibliotecas en 3D que cambian con las medidas del cliente.</td><td width="50%" valign="top"><a href="https://paginas-juanloaiza.vercel.app/barberia"><img src="juan/e-barberia.jpg" alt="La Navaja, barbería"></a><br><b><a href="https://paginas-juanloaiza.vercel.app/barberia">La Navaja</a></b><br>Barbería · estilo sobrio<br>Se escoge el corte en una foto, el barbero, el día y la hora.</td></tr>
<tr><td width="50%" valign="top"><a href="https://paginas-juanloaiza.vercel.app/comidas"><img src="juan/e-comidas.jpg" alt="Brasa y Masa, comidas"></a><br><b><a href="https://paginas-juanloaiza.vercel.app/comidas">Brasa y Masa</a></b><br>Comidas · estilo pop<br>Carta con fotos, total del pedido, reserva de mesa y mapa.</td><td width="50%" valign="top"><a href="https://paginas-juanloaiza.vercel.app/ventanas"><img src="juan/e-ventanas.jpg" alt="Claraluz, ventanas y cortinas"></a><br><b><a href="https://paginas-juanloaiza.vercel.app/ventanas">Claraluz</a></b><br>Ventanas y cortinas · estilo cálido<br>Ventanas en 3D a la medida, con la luz del sol a distintas horas.</td></tr>
<tr><td width="50%" valign="top"><a href="https://paginas-juanloaiza.vercel.app/gimnasio"><img src="juan/e-gimnasio.jpg" alt="Hierro Norte, gimnasio"></a><br><b><a href="https://paginas-juanloaiza.vercel.app/gimnasio">Hierro Norte</a></b><br>Gimnasio · estilo deportivo<br>El horario arma el plan según las clases que la persona marca.</td><td width="50%" valign="top"><a href="https://paginas-juanloaiza.vercel.app/eventos"><img src="juan/e-eventos.jpg" alt="Casa Nogal, eventos"></a><br><b><a href="https://paginas-juanloaiza.vercel.app/eventos">Casa Nogal</a></b><br>Eventos · estilo elegante<br>Cotización según la fiesta y los invitados, con fechas y programa.</td></tr>
<tr><td width="50%" valign="top"><a href="https://paginas-juanloaiza.vercel.app/concesionario"><img src="juan/e-concesionario.jpg" alt="Kilómetro 12, concesionario"></a><br><b><a href="https://paginas-juanloaiza.vercel.app/concesionario">Kilómetro 12</a></b><br>Concesionario · estilo tecnológico<br>Compara carros, calcula la cuota y aparta la prueba de manejo.</td><td width="50%" valign="top"><a href="https://paginas-juanloaiza.vercel.app/glamping"><img src="juan/e-glamping.jpg" alt="Alto Lucero, glamping"></a><br><b><a href="https://paginas-juanloaiza.vercel.app/glamping">Alto Lucero</a></b><br>Glamping · estilo de cine<br>Calendario, total de la estadía y cómo llegar.</td></tr>
</table>

## Cómo está hecho

- HTML, CSS y JavaScript, sin framework ni compilación. Cada página es un solo `index.html` con sus imágenes al lado.
- [Three.js](https://threejs.org) para los muebles y las ventanas en 3D.
- Funciona con teclado y en celular, y respeta la opción de reducir el movimiento.

## Verlo en su computador

```bash
git clone https://github.com/Juanloaiza25/pixeltinto.git
cd pixeltinto
python3 -m http.server 8000
```

Abra `http://localhost:8000`.

## Carpetas

| Ruta | Qué tiene |
| --- | --- |
| `index.html` | La página del estudio |
| `juan/` | La misma página en su dirección anterior, y sus imágenes |
| `ejemplos/` | El índice de los ejemplos |
| `odontologia/`, `muebles/`, … | Una carpeta por ejemplo |
| `vercel.json`, `_redirects` | Redirecciones para Vercel y Cloudflare Pages |

Para usar un ejemplo con un negocio real, ponga su celular con el 57 delante en la constante `TEL` de su `index.html`.

## Contacto

Juan Loaiza: [WhatsApp](https://wa.me/573128110894) · [LinkedIn](https://www.linkedin.com/in/juandiegoloaiza25/) · [GitHub](https://github.com/Juanloaiza25)
