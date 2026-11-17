# Changelog — FB-EDITOR

Registro delle modifiche e delle versioni del progetto FB-EDITOR e della relativa bacheca FB-ADMIN.

Il progetto adotta il sistema di versionamento **MAJOR.MINOR.PATCH**:

- **MAJOR**: modifiche importanti che possono interrompere la compatibilità.
- **MINOR**: nuove funzionalità compatibili.
- **PATCH**: correzioni di errori.

---

## [2.0.0] — 2026-11-16

**Ultima modifica:** 2026-11-16  
**Data di rilascio:** 2026-11-16  
**Stato:** Rilasciata

### Aggiunto
- Gestione visuale di sezioni, colonne e widget.
- Configurazione globale di colori e tipografia.
- Sfondi a gradiente lineare e radiale per sezioni e colonne.
- Widget Slider basato sulle immagini delle cartelle gallery.
- Selettore visuale delle icone Material Symbols.
- Gestione della Libreria Media in FB-ADMIN.
- Caricamento, sostituzione e gestione delle immagini.
- Cestino Media con ripristino ed eliminazione definitiva.
- Visualizzazione della versione software nella bacheca e nella Configurazione.

### Modificato
- Centralizzazione della configurazione globale in `site-config.json`.
- Protezione delle proprietà aggiuntive durante il salvataggio della configurazione.
- Uniformazione grafica dei pulsanti di FB-ADMIN.
- Miglioramento degli Inspector di sezioni, colonne e widget.

### Rimosso
- Vecchi widget `hero` e `hero-slide`, sostituiti dallo Slider.
- Pannello Global dell'editor, sostituito dalla gestione centralizzata della configurazione.

### Da completare
- Gestione delle versioni e dei rilasci dalla bacheca.
- Autenticazione e ruoli per FB-ADMIN.
- Estensione del controllo di utilizzo delle immagini ai riferimenti HTML, CSS, PHP e JavaScript.

---

## Versioni successive

Le nuove versioni saranno aggiunte sopra la versione 2.0.0, mantenendo lo storico dei rilasci precedenti.