const historyData = [
    // PODSTAWY GENETYKI I PRAWA MENDLA
    {
        id: 1,
        title: "Genotyp",
        desc: "Wszystkie geny w organizmie",
        titleKeywords: ["genotyp"],
        descKeywords: ["wszystkie geny w organizmie", "geny"]
    },
    {
        id: 2,
        title: "Fenotyp",
        desc: "Cechy organizmu widoczne z zewnątrz",
        titleKeywords: ["fenotyp"],
        descKeywords: ["cechy organizmu widoczne z zewnatrz", "cechy organizmu widoczne z zewnątrz"]
    },
    {
        id: 3,
        title: "Allel",
        desc: "Wersja genu (mogą być dominujące i recesywne)",
        titleKeywords: ["allel", "allele"],
        descKeywords: ["wersja genu", "dominujace", "dominujące", "recesywne"]
    },
    {
        id: 4,
        title: "Homozygota",
        desc: "Dominująca – 2 allele dominujące (2 a.d.); recesywna – 2 allele recesywne (2 a.r.)",
        titleKeywords: ["homozygota", "homozygota dominujaca", "homozygota recesywna"],
        descKeywords: ["2 allele dominujace", "2 allele recesywne", "2 a.d.", "2 a.r."]
    },
    {
        id: 5,
        title: "Heterozygota",
        desc: "Organizm posiadający 2 różne allele danego genu",
        titleKeywords: ["heterozygota"],
        descKeywords: ["2 rozne allele", "2 różne allele"]
    },
    {
        id: 6,
        title: "Gamety homozygoty",
        desc: "Dominującej – 1 allel dominujący (1 a.d.); recesywnej – 1 allel recesywny (1 a.r.)",
        titleKeywords: ["gamety homozygoty"],
        descKeywords: ["1 allel dominujacy", "1 allel recesywny", "1 a.d.", "1 a.r."]
    },
    {
        id: 7,
        title: "Gamety heterozygoty",
        desc: "50% gamet z allelem dominującym (a.d.) i 50% gamet z allelem recesywnym (a.r.)",
        titleKeywords: ["gamety heterozygoty"],
        descKeywords: ["50% a.d.", "50% a.r.", "50% gamet"]
    },
    {
        id: 8,
        title: "Prawo czystości gamet",
        desc: "W każdej gamecie znajduje się tylko 1 allel danego genu (I prawo Mendla)",
        titleKeywords: ["prawo czystosci gamet", "prawo czystości gamet", "i prawo mendla"],
        descKeywords: ["w kazdej gamecie jest 1 allel danego genu", "w każdej gamecie jest 1 allel danego genu"]
    },
    {
        id: 9,
        title: "Prawo niezależnej segregacji cech",
        desc: "Cechy dziedziczą się niezależnie od siebie (II prawo Mendla)",
        titleKeywords: ["prawo niezaleznej segregacji cech", "prawo niezależnej segregacji cech", "ii prawo mendla"],
        descKeywords: ["cechy dziedzicza sie niezaleznie od siebie", "cechy dziedziczą się niezależnie od siebie"]
    },

    // DZIEDZICZENIE CECH
    {
        id: 10,
        title: "Cechy dominujące u człowieka",
        desc: "Ciemne włosy, kręcone włosy, ciemne oczy, krew Rh+, piegi",
        titleKeywords: ["cechy dominujace", "cechy dominujące"],
        descKeywords: ["ciemne wlosy", "ciemne włosy", "krecone wlosy", "kręcone włosy", "ciemne oczy", "krew rh+", "piegi"]
    },
    {
        id: 11,
        title: "Dziedziczenie jednogenowe",
        desc: "Wykształcenie danej cechy zależy od jednego genu",
        titleKeywords: ["dziedziczenie jednogenowe"],
        descKeywords: ["wyksztalcenie danej cechy zalezy od jednego genu", "wykształcenie danej cechy zależy od jednego genu"]
    },
    {
        id: 12,
        title: "Dziedziczenie wielogenowe",
        desc: "Wykształcenie danej cechy zależy od wielu genów",
        titleKeywords: ["dziedziczenie wielogenowe"],
        descKeywords: ["wyksztalcenie danej cechy zalezy od wielu genow", "wykształcenie danej cechy zależy od wielu genów"]
    },
    {
        id: 13,
        title: "Dominacja pełna (zupełna)",
        desc: "Allel dominujący całkowicie dominuje nad drugim allelem (recesywnym)",
        titleKeywords: ["dominacja pelna", "dominacja pełna", "dominacja zupelna", "dominacja zupełna"],
        descKeywords: ["allel dominuje nad drugim"]
    },
    {
        id: 14,
        title: "Dominacja niepełna (niezupełna)",
        desc: "Allel nie dominuje całkowicie nad drugim (u heterozygoty powstaje cecha pośrednia)",
        titleKeywords: ["dominacja niepelna", "dominacja niepełna", "dominacja niezupelna", "dominacja niezupełna"],
        descKeywords: ["allel nie dominuje nad drugim"]
    },
    {
        id: 15,
        title: "Kodominacja",
        desc: "Sposób dziedziczenia, w którym 2 allele genu są równorzędne (oba dominujące lub recesywne) i ujawniają się jednocześnie",
        titleKeywords: ["kodominacja"],
        descKeywords: ["2 allele genu sa dominujace lub recesywne", "2 allele genu są dominujące lub recesywne"]
    },

    // CHROMOSOMY I PŁEĆ
    {
        id: 16,
        title: "Kariotyp",
        desc: "Zestaw wszystkich chromosomów w komórce diploidalnej (22 pary autosomów, 1 para chromosomów płci)",
        titleKeywords: ["kariotyp"],
        descKeywords: ["zestaw wszystkich chromosomow w komorce diploidalnej", "22 pary autosomow", "1 para chromosomow plci"]
    },
    {
        id: 17,
        title: "Cechy sprzężone z płcią",
        desc: "Cechy warunkowane przez geny leżące na chromosomach płci (głównie na chromosomie X)",
        titleKeywords: ["cechy sprzezone z plcia", "cechy sprzężone z płcią"],
        descKeywords: ["geny na chromosomach plci", "glownie na x", "głównie na x"]
    },
    {
        id: 18,
        title: "Daltonizm",
        desc: "Choroba sprzężona z płcią – allel recesywny Xd, prawidłowe widzenie warunkuje allel dominujący XD",
        titleKeywords: ["daltonizm"],
        descKeywords: ["allel recesywny xd", "prawidlowe widzenie dominujacy xd", "prawidłowe widzenie dominujący xd"]
    },
    {
        id: 19,
        title: "Hemofilia",
        desc: "Choroba sprzężona z płcią warunkowana przez allel recesywny Xd (częściej chorują mężczyźni)",
        titleKeywords: ["hemofilia"],
        descKeywords: ["allele recesywne xd", "czesciej choruja mezczyzni", "częściej chorują mężczyźni"]
    },

    // ZMIENNOŚĆ, MUTACJE I CHOROBY GENETYCZNE
    {
        id: 20,
        title: "Zmienność organizmów",
        desc: "Różnice pomiędzy osobnikami należącymi do jednego gatunku",
        titleKeywords: ["zmiennosc organizmow", "zmienność organizmów"],
        descKeywords: ["roznice pomiedzy osobnikami z jednego gatunku", "różnice pomiędzy osobnikami z jednego gatunku"]
    },
    {
        id: 21,
        title: "Zmienność genetyczna",
        desc: "Zróżnicowanie genotypów osobników jednego gatunku",
        titleKeywords: ["zmiennosc genetyczna", "zmienność genetyczna"],
        descKeywords: ["zroznicowanie genotypow osobnikow jednego gatunku", "zróżnicowanie genotypów osobników jednego gatunku"]
    },
    {
        id: 22,
        title: "Rekombinacja",
        desc: "Proces prowadzący do uzyskania różnorodności układów alleli genów tworzących genotypy",
        titleKeywords: ["rekombinacja"],
        descKeywords: ["uzyskanie roznorodnosci ukladow alleli genow", "uzyskania różnorodności układów alleli genów"]
    },
    {
        id: 23,
        title: "Mutacja",
        desc: "Nagła, trwała zmiana w materiale genetycznym, która może tworzyć nowe allele i geny",
        titleKeywords: ["mutacja"],
        descKeywords: ["nagla trwala zmiana w materiale genetycznym", "nagła trwała zmiana w materiale genetycznym"]
    },
    {
        id: 24,
        title: "Rodzaje mutacji",
        desc: "Mutacje genowe (punktowe) oraz mutacje chromosomowe (strukturalne i liczbowe)",
        titleKeywords: ["rodzaje mutacji", "mutacje"],
        descKeywords: ["genowe i chromosomowe", "strukturalne i liczbowe"]
    },
    {
        id: 25,
        title: "Czynniki mutagenne fizyczne",
        desc: "Czynniki: wysoka temperatura, promieniowanie UV, promieniowanie rentgenowskie; Skutki: np. promieniowanie UV może rozwijać czerniaka",
        titleKeywords: ["czynniki mutagenne fizyczne", "mutageny fizyczne"],
        descKeywords: ["wysoka temperatura", "promieniowanie uv", "promieniowanie rentgenowskie", "czerniak"]
    },
    {
        id: 26,
        title: "Czynniki mutagenne chemiczne",
        desc: "Czynniki: konserwanty żywności, niektóre zanieczyszczenia, dym tytoniowy; Skutki: dym tytoniowy może powodować nowotwory płuc, żołądka lub jelita grubego",
        titleKeywords: ["czynniki mutagenne chemiczne", "mutageny chemiczne"],
        descKeywords: ["konserwanty zywnosci", "konserwanty żywności", "dym tytoniowy", "nowotwory pluc", "nowotwory płuc"]
    },
    {
        id: 27,
        title: "Czynniki mutagenne biologiczne",
        desc: "Czynniki: wirusy, grzyby, bakterie; Skutki: zakażenie wirusem HPV może rozwijać raka szyjki macicy",
        titleKeywords: ["czynniki mutagenne biologiczne", "mutageny biologiczne"],
        descKeywords: ["wirusy", "grzyby", "bakterie", "hpv", "rak szyjki macicy"]
    },
    {
        id: 28,
        title: "Transformacja nowotworowa",
        desc: "Mutacja materiału genetycznego prowadząca do zmiany prawidłowej komórki w komórkę nowotworową",
        titleKeywords: ["transformacja nowotworowa"],
        descKeywords: ["zmiana prawidlowej komorki w nowotworowa", "zmiany prawidłowej komórki w nowotworową"]
    },
    {
        id: 29,
        title: "Choroby jednogenowe",
        desc: "Choroby wywołane przez mutacje w pojedynczym genie",
        titleKeywords: ["choroby jednogenowe"],
        descKeywords: ["przez mutacje w jednym genie"]
    },
    {
        id: 30,
        title: "Aberracje chromosomowe",
        desc: "Nieprawidłowości wywołane przez mutacje związane ze strukturą lub liczbą chromosomów (np. zespół Downa)",
        titleKeywords: ["aberracje chromosomowe"],
        descKeywords: ["nieprawidlowosci przez mutacje zwiazane ze struktura lub liczba chromosomow", "down", "zespol downa", "zespół downa"]
    }
];