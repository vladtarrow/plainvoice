# Cómo guardo las fotos del móvil

Durante años confié en que el teléfono haría las copias por su cuenta. No las hacía. Lo descubrí el invierno pasado, cuando se me cayó en un andén y perdí casi dos meses de fotos de mi hija, entre ellas las de su primer cumpleaños.

Desde entonces tengo una rutina sencilla. Cada domingo conecto el móvil al ordenador y copio la carpeta de la cámara a un disco externo. Una vez al mes llevo ese disco a casa de mi hermano, que guarda una segunda copia en un cajón.

Para no depender de la memoria, dejo el comando escrito en una nota:

```bash
rsync -av --ignore-existing /media/movil/DCIM/ /media/copias/fotos/
```

La opción `--ignore-existing` evita volver a copiar lo que ya está en el disco, así que el proceso tarda poco: unos tres minutos en una semana normal, algo más después de las vacaciones.

¿Es perfecto? No. Si el disco falla el mismo día que el teléfono, pierdo una semana de fotos, y lo acepto. Tampoco he resuelto qué hacer con los vídeos largos, que ocupan muchísimo y casi nunca vuelvo a ver.

Lo que no quiero es volver a buscar en la nube fotos que nunca llegaron a subirse. Aquella tarde, sentada en el suelo del andén con la pantalla rota, entendí que la copia que no compruebo es una copia que no existe. Por eso, el primer domingo de cada mes, abro una carpeta cualquiera del disco y miro un par de fotos para saber que siguen ahí.
