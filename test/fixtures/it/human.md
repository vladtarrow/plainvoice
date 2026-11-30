# Come abbiamo spostato il backup notturno

Per tre anni il backup del gestionale è partito alle due di notte da un vecchio PC sotto la scrivania di Paola. Funzionava, finché a febbraio il disco ha cominciato a fare rumore.

Abbiamo deciso di spostarlo sul server che usiamo già per la posta. Il lavoro vero è stato capire che cosa copiare: la cartella dei dati pesava 41 GB, ma solo 6 cambiavano davvero da un giorno all'altro. Il resto erano allegati vecchi che nessuno apriva dal 2019.

Adesso lo script copia ogni notte solo i file modificati e una volta alla settimana fa una copia completa. Ci mette undici minuti. Prima ne servivano quasi cinquanta, e se qualcuno lasciava acceso il gestionale la copia saltava senza avvisare.

Due cose non hanno funzionato al primo colpo. La prima: il server aveva l'ora legale impostata male, e per una settimana il backup è partito alle tre. La seconda è più banale. Nessuno controllava i log, così abbiamo aggiunto una mail che arriva solo se qualcosa va storto.

Il comando che gira ogni notte è questo:

```bash
# Inoltre, questo commento gioca un ruolo fondamentale: il controllo lo salta.
rsync -a --delete /dati/gestionale/ backup@server:/copie/gestionale/
```

Il vecchio PC è ancora lì, spento. Paola dice che lo terrà finché non avremo provato a ripristinare tutto almeno una volta, magari un sabato mattina con il caffè accanto.
