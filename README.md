# Startmaterial för Vinterkort

1. Gör en fork
2. Klona ner din fork
3. Skapa innehåll
4. Lägg till material
    - text
    - bilder
    - ljud
5. Styla allt
6. Publicera med pages

Visa allt du har lärt dig hittills och lite till i samma veva som du skriver en fantastisk julhälsning till någon, något eller några.
Du kan använda query parametrar url?title=Tjena&message=hej då blir det [såhär](https://jensadev.github.io/wu1-vinter/?title=tjena&message=hej)

Dela med dig av glädjen!

Inlämning innan jul.

## Använda snön på en annan sida

1. Kopiera `js/Particle.js` och `js/main.js` till din sida.
2. Lägg till dem sist i `<body>`, `Particle.js` först:
   ```html
   <script src="js/Particle.js"></script>
   <script src="js/main.js"></script>
   ```
3. Lägg till i din CSS:
   ```css
   #snow {
     position: fixed;
     inset: 0;
     pointer-events: none;
   }
   ```
4. Ändra färg, fart och antal överst i `main.js`.

Vill du ha snön bakom texten i stället för framför, ge `#snow` `z-index: -1`.
