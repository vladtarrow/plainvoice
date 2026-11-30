# Sauvegarder ses photos sans y penser

L'hiver dernier, le disque dur de mon ordinateur portable a lâché un mardi soir, sans prévenir. J'avais une sauvegarde, mais elle datait de quatre mois. J'ai perdu les photos d'un voyage en Bretagne et une partie des factures de l'atelier.

Depuis, je ne compte plus sur ma mémoire. Un petit script tourne chaque nuit à deux heures et copie le dossier des photos vers un disque branché sur la box. Il tient en trois lignes :

```sh
#!/bin/sh
rsync -a --delete /home/lea/Photos/ /mnt/nas/photos/
date >> /home/lea/sauvegarde.log
```

L'option `--delete` fait peur au début. Elle efface sur le disque de sauvegarde ce que j'ai supprimé sur l'ordinateur, si bien que les deux dossiers restent identiques d'une nuit à l'autre. Si je jette une photo par erreur, j'ai jusqu'à la nuit suivante pour la récupérer. Pour moi, le compromis est acceptable ; pour des documents de travail, je garderais plusieurs versions.

Le journal sert surtout à me rassurer. Une fois par mois, je regarde la dernière ligne, et si la date est vieille, je sais que quelque chose a cassé.

Reste le cas de l'incendie ou du cambriolage, où l'ordinateur et le disque disparaîtraient ensemble. Pour celui-là, je dépose deux fois par an une copie chez ma sœur, à vingt minutes de chez moi. La méthode est rustique. Elle m'a coûté un disque à 60 € et une demi-heure de réglages, et elle tourne sans moi depuis bientôt un an.
