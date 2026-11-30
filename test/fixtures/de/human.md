# Wie ich meine Fotos sichere

Vor zwei Jahren ist mir eine externe Festplatte vom Schreibtisch gefallen. Danach lief sie noch genau einmal an, lange genug, um ein Drittel der Urlaubsbilder von 2019 zu retten. Den Rest habe ich nie wiedergesehen.

Seitdem gilt bei mir eine einfache Regel: Jede Datei liegt an drei Orten. Einmal auf dem Laptop, einmal auf einer Platte im Regal und einmal bei einem Speicheranbieter, der seine Rechenzentren in Frankfurt hat. Das kostet mich knapp vier Euro im Monat.

Die Kopie auf die Platte im Regal erledigt ein kleines Skript, das ich jeden Sonntagabend laufen lasse:

```bash
rsync -av --delete ~/Bilder/ /Volumes/Archiv/Bilder/
```

Das `--delete` sorgt dafür, dass gelöschte Fotos auch im Archiv verschwinden. Am Anfang fand ich das gefährlich, und ein paarmal hat es mich tatsächlich geärgert. Inzwischen starte ich vorher einen Testlauf mit `-n` und schaue mir die Liste an.

Perfekt ist das nicht. Wenn die Wohnung abbrennt, sind Laptop und Platte gleichzeitig weg, und die Online-Kopie hängt immer ein paar Tage hinterher. Aber seit ich so arbeite, habe ich kein einziges Bild mehr verloren. Und der Sonntagabend hat ein kleines Ritual bekommen, das mir fast fehlt, wenn ich verreist bin.

Falls du ein ähnliches System hast und es anders löst, schreib mir gern. Mich interessiert vor allem, wie andere mit großen Videodateien umgehen, die bei mir inzwischen mehr Platz brauchen als alle Fotos zusammen.
