const catalogoBase = [
    {
        nome: "Breaking Bad",
        genero: "Drama / Crime",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/thumb/e/e9/Breaking_bad_2_temporada_poster.jpg/250px-Breaking_bad_2_temporada_poster.jpg"
    },
    {
        nome: "Better Call Saul",
        genero: "Drama / Crime",
        imagem: "https://acdn-us.mitiendanube.com/stores/004/687/740/products/pos-02422-5dde62e482686238dc17181235268493-1024-1024.webp"
    },
    {
        nome: "El Camino: Um Filme Breaking Bad",
        genero: "Drama / Crime",
        imagem: "https://m.media-amazon.com/images/M/MV5BMzBlNTdjZTctZTEzZi00MjY0LTgyNzMtNTk2ODI0Mjc3ZDQ5XkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Interestelar",
        genero: "Ficção Científica / Drama",
        imagem: "https://ingresso-a.akamaihd.net/img/cinema/cartaz/4238-cartaz.jpg"
    },
    {
        nome: "Fórmula 1: O Filme",
        genero: "Drama / Esporte",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/c/c1/F1.webp"
    },
    {
        nome: "Perdido em Marte",
        genero: "Ficção Científica / Aventura",
        imagem: "https://br.web.img3.acsta.net/c_310_420/pictures/16/01/18/18/57/082205.jpg"
    },
    {
        nome: "Top Gun - Ases Indomáveis",
        genero: "Ação / Drama",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/60f46fe103a9ab24df7435898e03337d98bf831c87992883eb56cfb137c9bff2._UR2000,3000_CLs%7C2000,3000%7C/G/bundle/BottomRightCardGradient2x3.png,/G/01/digital/video/merch/subs/benefit-id/a-f/amcplus/logos/channels-logo-white.png%7C0,0,2000,3000+0,0,2000,3000+1689,2798,224,115_kv9f521609c26a2a9e264491870f1f07a8_.jpg"
    },
    {
        nome: "Top Gun: Maverick",
        genero: "Ação / Drama",
        imagem: "https://m.media-amazon.com/images/M/MV5BMDBkZDNjMWEtOTdmMi00NmExLTg5MmMtNTFlYTJlNWY5YTdmXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Stranger Things",
        genero: "Ficção científica / Terror",
        imagem: "https://veja.abril.com.br/wp-content/uploads/2016/11/strangerthings3.jpg?quality=70&strip=all"
    },
    {
        nome: "Guerra Mundial Z",
        genero: "Ação / Terror",
        imagem: "https://images.justwatch.com/poster/325964234/s166/guerra-mundial-z.jpgg"
    },
    {
        nome: "The Witcher",
        genero: "Fantasia / Ação",
        imagem: "https://image.tmdb.org/t/p/w500/7vjaCdMw15FEbXyLQTVa04URsPm.jpg"
    },
    {
        nome: "Dark",
        genero: "Ficção científica / Mistério",
        imagem: "https://image.tmdb.org/t/p/w500/apbrbWs8M9lyOpJYU5WXrpFbk1Z.jpg"
    },
    {
        nome: "The Sopranos",
        genero: "Crime / Drama",
        imagem: "https://acdn-us.mitiendanube.com/stores/004/687/740/products/pos-02566-6eab4e53bc4124448617181224318596-1024-1024.webp"
    },
    {
        nome: "MIB - Homens de Preto",
        genero: "Ficção Científica / Comédia",
        imagem: "https://br.web.img3.acsta.net/medias/nmedia/18/90/71/71/20109801.jpg"
    },
    {
        nome: "MIB - Homens de Preto II",
        genero: "Ficção Científica / Comédia",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/b/bf/MIB_2.jpg/revision/latest?cb=20241120043246&path-prefix=pt-br"
    },
    {
        nome: "MIB - Homens de Preto III",
        genero: "Ficção Científica / Comédia",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/34c3298a7f0dc232617f8c92e0a61a24d297cdfefe7157c2daa625326a0bea78.jpg"
    },
    {
        nome: "MIB: Homens de Preto - Internacional",
        genero: "Ficção Científica / Comédia",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNALIgHoHyzBq_fAm6KBo2_jStS1SA3s4tjw&s"
    },
    {
        nome: "Narcos",
        genero: "Crime / Biografia",
        imagem: "https://image.tmdb.org/t/p/w500/rTmal9fDbwh5F0waol2hq35U4ah.jpg"
    },
    {
        nome: "Avatar (2009)",
        genero: "Ficção Científica / Aventura",
        imagem: "https://m.media-amazon.com/images/I/91N1lG+LBIS._AC_UF894,1000_QL80_.jpg"
    },
    {
        nome: "Avatar: O Caminho da Água",
        genero: "Ficção Científica / Aventura",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/2013376a43d7ead3ba4cbca524442980bdbd41aad15ae792228d551ba0f76862.jpg"
    },
    {
        nome: "Avatar: Fogo e Cinzas",
        genero: "Ficção Científica / Aventura",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/3ec6a5c09f6f9a61d4f7693ec02aedfbd51eb5da36ce8d80ad70b229006fc2fb.jpg"
    },
    {
        nome: "Peaky Blinders",
        genero: "Crime / Drama",
        imagem: "https://veja.abril.com.br/wp-content/uploads/2016/11/pbcartaz2.jpg?quality=70&strip=all"
    },
    {
        nome: "Round 6",
        genero: "Suspense / Drama",
        imagem: "https://image.tmdb.org/t/p/w500/dDlEmu3EZ0Pgg93K2SVNLCjCSvE.jpg"
    },
    {
        nome: "Avatar: A Lenda de Aang",
        genero: "Animação / Fantasia",
        imagem: "https://static.wikia.nocookie.net/vozesportuguesas/images/8/86/Avatar_Aang.png/revision/latest?cb=20200919162025&path-prefix=pt"
    },
    {
        nome: "Avatar: A Lenda de Korra",
        genero: "Animação / Fantasia",
        imagem: "https://br.web.img3.acsta.net/pictures/14/07/18/10/18/130208.jpg"
    },
    {
        nome: "Avatar: O Último Mestre do Ar",
        genero: "Fantasia / Aventura",
        imagem: "https://www.papodecinema.com.br/wp-content/uploads/2015/07/20190416-268x0w.webp"
    },
    {
        nome: "Wandinha",
        genero: "Mistério / Comédia",
        imagem: "https://image.tmdb.org/t/p/w500/9PFonBhy4cQy7Jz20NpMygczOkv.jpg"
    },
    {
        nome: "Harry Potter e a Pedra Filosofal",
        genero: "Fantasia / Aventura",
        imagem: "https://irs.www.warnerbros.com.br/keyart-jpeg/movies/media/browser/HarryPotter1_SS_MagicalMovieMode_V_DD_KA_TT_2000x2841_300dpi_BR.jpg"
    },
    {
        nome: "Harry Potter e a Câmara Secreta",
        genero: "Fantasia / Aventura",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/90d472ec5e2bfb57399f22f0037c9cf7be9fb7a452a73f741805472092bca6ad.jpg"
    },
    {
        nome: "Harry Potter e o Prisioneiro de Azkaban",
        genero: "Fantasia / Aventura",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/c3252cec645a77bc7bfb61a99e5737b02b1e6d4768b245a52d21ac541490c048.jpg"
    },
    {
        nome: "Harry Potter e o Cálice de Fogo",
        genero: "Fantasia / Aventura",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/9/93/Harry_Potter_e_o_C%C3%A1lice_de_Fogo.png/revision/latest/scale-to-width-down/1200?cb=20220901192935&path-prefix=pt-br"
    },
    {
        nome: "Harry Potter e a Ordem da Fênix",
        genero: "Fantasia / Aventura",
        imagem: "https://irs.www.warnerbros.com.br/keyart-jpeg/movies/media/browser/Harry_Potter_and_the_Order_of_the_Phoenix_Keyart_0.jpg"
    },
    {
        nome: "Harry Potter e o Enigma do Príncipe",
        genero: "Fantasia / Aventura",
        imagem: "https://www.cinebelasartes.com.br/wp-content/uploads/2022/04/enigma-do-principe-min-scaled.jpg"
    },
    {
        nome: "Harry Potter e as Relíquias da Morte - Parte 1",
        genero: "Fantasia / Aventura",
        imagem: "https://play-lh.googleusercontent.com/dOuNBdEfnjwy20CHeqKLg1oWDJhzVNULswLae2u7IE7H5e6K2eyQdoxd1mgz951x0s2ihila9kkGqOcvIaQ"
    },
    {
        nome: "Harry Potter e as Relíquias da Morte - Parte 2",
        genero: "Fantasia / Aventura",
        imagem: "https://cinema-em-cena.nyc3.cdn.digitaloceanspaces.com/reviews/318/yD3VosOVW8WxPUzBDpEdzfv5pGx.jpg"
    },
    {
        nome: "Animais Fantásticos e Onde Habitam",
        genero: "Fantasia / Aventura",
        imagem: "https://cinema-em-cena.nyc3.cdn.digitaloceanspaces.com/reviews/1551/sGkt9ekX5cgRYKRIiJM27Xp3piR.jpg"
    },
    {
        nome: "Animais Fantásticos: Os Crimes de Grindelwald",
        genero: "Fantasia / Aventura",
        imagem: "https://cinema-em-cena.nyc3.cdn.digitaloceanspaces.com/reviews/1700/oANEhQDQ3eB8tcqRPSzABim8oNg.jpg"
    },
    {
        nome: "Animais Fantásticos: Os Segredos de Dumbledore",
        genero: "Fantasia / Aventura",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/c2af1e0f11a39c0d1d5861f7c0d091f223cc020cb631e3f61f12c4a29226d43a.jpg"
    },
    {
        nome: "It: Uma Obra-Prima do Medo",
        genero: "Terror",
        imagem: "https://www.cafecomfilme.com.br/media/k2/items/cache/97682e7a1e3f8c89901359872d5bb48e_XL.jpg?t=20221205_134514"
    },
    {
        nome: "It: A Coisa",
        genero: "Terror",
        imagem: "https://br.web.img3.acsta.net/c_310_420/pictures/17/03/30/22/44/345288.jpg"
    },
    {
        nome: "It: A Coisa - Capítulo 2",
        genero: "Terror",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/7/7f/It_-_Cap%C3%ADtulo_Dois.png/revision/latest?cb=20251231013917&path-prefix=pt-br"
    },
    {
        nome: "IT: Bem-Vindos a Derry",
        genero: "Terror / Suspense",
        imagem: "https://m.media-amazon.com/images/M/MV5BNDFmODE3NDktZGVhNS00M2NmLWI1NDAtNTgzOTA0ZGFhODFiXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "O Iluminado",
        genero: "Terror / Suspense",
        imagem: "https://br.web.img3.acsta.net/pictures/14/10/10/19/21/152595.jpg"
    },
    {
        nome: "Doutor Sono",
        genero: "Terror / Suspense",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/4da7bc0f728bd7cc0f9f148212a9af77214572364306c01452bcfa442c30e7df.jpg"
    },
    {
        nome: "Fallout",
        genero: "Ficção científica / Ação",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwhhgeuRgHUV0lqyqB1npJRcRX6cr52rfMpQ&s"
    },
    {
        nome: "Black Mirror",
        genero: "Ficção científica",
        imagem: "https://veja.abril.com.br/wp-content/uploads/2016/11/blackmirror-cartaz.png"
    },
    {
        nome: "Lost",
        genero: "Drama / Mistério",
        imagem: "https://image.tmdb.org/t/p/original/h0AIjSt9u2yjSzgTBhuQZVCXwCv.jpg"
    },
    {
        nome: "Mr. Robot",
        genero: "Drama / Tech",
        imagem: "https://veja.abril.com.br/wp-content/uploads/2016/11/s1mr-cartaz1.jpg?quality=70&strip=all%201381520"
    },
    {
        nome: "Supernatural",
        genero: "Fantasia / Terror",
        imagem: "https://acdn-us.mitiendanube.com/stores/004/687/740/products/pos-02543-207612828b189f2bbb17181231796622-1024-1024.webp"
    },
    {
        nome: "Piratas do Caribe: A Maldição da Pérola Negra",
        genero: "Aventura / Fantasia",
        imagem: "https://cinema-em-cena.nyc3.cdn.digitaloceanspaces.com/reviews/1018/xsAlxvMCRzyreLxdZL1dOUSbonV.jpg"
    },
    {
        nome: "Piratas do Caribe: O Baú da Morte",
        genero: "Aventura / Fantasia",
        imagem: "https://m.media-amazon.com/images/M/MV5BNDZkNWFkMDUtZDA5Mi00MjFmLWFjZmYtYWY1ZTU3ZWJjNjNhXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Piratas do Caribe: No Fim do Mundo",
        genero: "Aventura / Fantasia",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/9/93/No_fim_do_mundo.jpeg/revision/latest/scale-to-width/360?cb=20230719103040&path-prefix=pt-br"
    },
    {
        nome: "Piratas do Caribe: Navegando em Águas Misteriosas",
        genero: "Aventura / Fantasia",
        imagem: "https://br.web.img3.acsta.net/c_310_420/medias/nmedia/18/87/33/06/20028706.jpg"
    },
    {
        nome: "Piratas do Caribe: A Vingança de Salazar",
        genero: "Aventura / Fantasia",
        imagem: "https://play-lh.googleusercontent.com/ieaxh-o1maNRk1gq1_LmyJkKhcRyo_K-YAvowQTlL6eFIcJECCB3sIHMbEJVF7Dek09Y"
    },
    {
        nome: "Arquivo X",
        genero: "Sci-Fi / Mistério",
        imagem: "https://m.media-amazon.com/images/M/MV5BNzg3ODVhZWEtYmI0MC00NDQ0LWEyNGYtM2M0MTRhZTZmMjU3XkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Filhos da Anarquia",
        genero: "Crime / Drama",
        imagem: "https://i.pinimg.com/originals/20/80/01/208001432d028136147c0c094a869fae.jpg"
    },
    {
        nome: "Gambito da Rainha",
        genero: "Drama",
        imagem: "https://m.media-amazon.com/images/M/MV5BNjIwM2M4YjktOGZmNy00MTFiLThjYTMtYjdmMzRjOWNjZDk1XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Suits",
        genero: "Drama Jurídico",
        imagem: "https://i.pinimg.com/236x/93/cc/d4/93ccd41dd53190e0251e8a7d1dc86b37.jpg"
    },
    {
        nome: "Designated Survivor",
        genero: "Drama Político",
        imagem: "https://www.papodecinema.com.br/wp-content/uploads/2017/07/20170714-designated-survivor-papo-de-cinema-cartaz.webp"
    },
    {
        nome: "Senna",
        genero: "Biografia / Drama",
        imagem: "https://www.papodecinema.com.br/wp-content/uploads/2024/11/20241129-senna-papo-de-cinema-cartaz-teaser.webp"
    },
    {
        nome: "Os Bad Boys",
        genero: "Ação / Comédia",
        imagem: "https://br.web.img2.acsta.net/c_310_420/medias/nmedia/18/87/25/48/19873594.jpg"
    },
    {
        nome: "Bad Boys II",
        genero: "Ação / Comédia",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/6dc66d66df0535552251394cb39611b2f93e4239a41c28d6f5f75cdda083a231._UR2000,3000_.jpg"
    },
    {
        nome: "Bad Boys Para Sempre",
        genero: "Ação / Comédia",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQhIhJr5VAe82tm0MvsPFnUWpOOiEu1gkIEw&sg"
    },
    {
        nome: "Bad Boys: Até o Fim",
        genero: "Ação / Comédia",
        imagem: "https://br.web.img3.acsta.net/img/b0/17/b0173047cc91f385964595cc30cbb975.jpg"
    },
    {
        nome: "Django Livre",
        genero: "Drama / Faroeste",
        imagem: "https://cinema-em-cena.nyc3.cdn.digitaloceanspaces.com/reviews/168/ar63Sx8jeqk0OOu2uchS477S2zE.jpg"
    },
    {
        nome: "Bastardos Inglórios",
        genero: "Guerra / Drama",
        imagem: "https://br.web.img2.acsta.net/medias/nmedia/18/90/43/36/20096333.jpg"
    },
    {
        nome: "Titanic",
        genero: "Drama / Romance",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/9/94/Titanic-poster-2012-original-cinema.jpg/revision/latest/scale-to-width/360?cb=20260331015843&path-prefix=pt-br"
    },
    {
        nome: "Sete Homens e um Destino",
        genero: "Faroeste / Ação",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/8d4a8f98c589aa02328c19feeaf86db588e044cfc9141d95259da60befdda800.jpg"
    },
    {
        nome: "Ford vs Ferrari",
        genero: "Drama / Esporte",
        imagem: "https://play-lh.googleusercontent.com/oaU-2QOYP7PW4QMw-1f0pyuLAQ_Jvq2iHTZ8qqiCeSmfy4E3P1ddX0hJVl_DVnLdLOg"
    },
    {
        nome: "The Last of Us",
        genero: "Drama / Pós-apocalíptico",
        imagem: "https://image.tmdb.org/t/p/w500/uKvVjHNqB5VmOrdxqAt2F7J78ED.jpg"
    },
    {
        nome: "Chernobyl",
        genero: "Drama Histórico",
        imagem: "https://image.tmdb.org/t/p/w500/hlLXt2tOPT6RRnjiUmoxyG1LTFi.jpg"
    },
    {
        nome: "Westworld",
        genero: "Ficção Científica",
        imagem: "https://image.tmdb.org/t/p/w500/8MfgyFHf7XEboZJPZXCIDqqiz6e.jpg"
    },
    {
        nome: "Alice in Borderland",
        genero: "Suspense / Ficção Científica",
        imagem: "https://image.tmdb.org/t/p/w500/20mOwAAPwZ1vLQkw0fvuQHiG7bO.jpg"
    },
    {
        nome: "Transformers (2007)",
        genero: "Ação / Ficção Científica",
        imagem: "https://http2.mlstatic.com/D_NQ_NP_902625-MLB107900326872_032026-O.webp"
    },
    {
        nome: "Transformers: A Vingança dos Derrotados",
        genero: "Ação / Ficção Científica",
        imagem: "https://d2d7ho1ae66ldi.cloudfront.net/ArquivoTitulos/6edb3a56-ffe8-11ea-aa6e-9587410378a2/800_Transformers+2+-+A+Vingan%C3%A7a+dos+Derrotados.jpg"
    },
    {
        nome: "Transformers: O Lado Oculto da Lua",
        genero: "Ação / Ficção Científica",
        imagem: "https://cinecriticas.com.br/wp-content/uploads/2011/06/Cine2.jpg"
    },
    {
        nome: "Transformers: A Era da Extinção",
        genero: "Ação / Ficção Científica",
        imagem: "https://cdn.iset.io/assets/52438/produtos/1795/aaa.jpg"
    },
    {
        nome: "Transformers: O Último Cavaleiro",
        genero: "Ação / Ficção Científica",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/d/d7/TransformersLastKnight.jpg/revision/latest?cb=20241115052014&path-prefix=pt-br"
    },
    {
        nome: "Bumblebee",
        genero: "Ação / Ficção Científica",
        imagem: "https://m.media-amazon.com/images/M/MV5BMjUwNjU5NDMyNF5BMl5BanBnXkFtZTgwNzgxNjM2NzM@._V1_.jpg"
    },
    {
        nome: "Transformers: O Despertar das Feras",
        genero: "Ação / Ficção Científica",
        imagem: "https://ingresso-a.akamaihd.net/prd/img/movie/transformers-o-despertar-das-feras/d26ab0be-eb25-44d3-8f37-e517066c0113.webp"
    },
    {
        nome: "Transformers: O Início",
        genero: "Animação / Ficção Científica",
        imagem: "https://ingresso-a.akamaihd.net/prd/img/movie/transformers-o-inicio/101f391e-91e4-4fab-a18d-a1668e241e7a.webp"
    },
    {
        nome: "Hannibal",
        genero: "Suspense / Crime",
        imagem: "https://br.web.img3.acsta.net/pictures/18/09/18/01/28/2276088.jpg"
    },
    {
        nome: "You",
        genero: "Suspense / Drama",
        imagem: "https://i.pinimg.com/736x/9b/12/f4/9b12f4aba36c8a6dce73c472e3853dd1.jpg"
    },
    {
        nome: "Vis a Vis",
        genero: "Drama / Crime",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZL219M945rDXRkP8TsU2FP34PO8AK9Iq2xg&s"
    },
    {
        nome: "Doctor Who",
        genero: "Ficção Científica / Aventura",
        imagem: "https://image.tmdb.org/t/p/w500/8FHthx4Vu81J4X5BTLhJYK9Gtbs.jpg"
    },
    {
        nome: "The 100",
        genero: "Ficção Científica / Drama",
        imagem: "https://image.tmdb.org/t/p/w500/wcaDIAG1QdXQLRaj4vC1EFdBT2.jpg"
    },
    {
        nome: "Perdidos no Espaço",
        genero: "Ficção Científica / Drama",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQe6nvR2QmKhVbP7w37RHXgUfN750HKWJir3g&s"
    },
    {
        nome: "Irmãos de Guerra",
        genero: "Guerra / Drama",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIItfeV5GfYATIDxSCEjZfxBO6l5zSBTN59w&s"
    },
    {
        nome: "Indiana Jones e os Caçadores da Arca Perdida",
        genero: "Aventura / Ação",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQC3oWNeMaBqFHs7yRNjISOSQyvLEaHND40JA&s"
    },
    {
        nome: "Indiana Jones e o Templo da Perdição",
        genero: "Aventura / Ação",
        imagem: "https://br.web.img3.acsta.net/c_310_420/medias/nmedia/18/91/98/02/20172661.jpg"
    },
    {
        nome: "Indiana Jones e a Última Cruzada",
        genero: "Aventura / Ação",
        imagem: "https://br.web.img2.acsta.net/medias/nmedia/18/91/98/15/20172684.jpg"
    },
    {
        nome: "Indiana Jones e o Reino da Caveira de Cristal",
        genero: "Aventura / Ação",
        imagem: "https://static.wikia.nocookie.net/dublagempedia/images/b/bf/20191128-poster.jpg/revision/latest?cb=20200319004038&path-prefix=pt-br"
    },
    {
        nome: "Indiana Jones e a Relíquia do Destino",
        genero: "Aventura / Ação",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYdB8f-GktjcMl4Oi3SHj5WhiAx85jWwm_ag&s"
    },
    {
        nome: "Noite Adentro",
        genero: "Ficção Científica / Suspense",
        imagem: "https://m.media-amazon.com/images/M/MV5BYmI5N2ZhMmMtZThkYS00ZmYyLWI0NWItNWI4ZDg0MjVkOTczXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "O Submarino",
        genero: "Ficção Científica / Drama",
        imagem: "https://www.papodecinema.com.br/wp-content/uploads/2022/04/20220420-o-submarino-papo-de-cinema-cartaz-teaser.webp"
    },
    {
        nome: "Godzilla (2014)",
        genero: "Ação / Ficção Científica",
        imagem: "https://m.media-amazon.com/images/M/MV5BODUzN2MyOTctMDQ3ZS00ZmUyLWE2ZjYtNGZmMjc1ODhkZmJkXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Kong: A Ilha da Caveira",
        genero: "Aventura / Ação",
        imagem: "https://static.wikia.nocookie.net/dublagempedia/images/f/f8/Kongcaveira.jpg/revision/latest?cb=20210821160020&path-prefix=pt-br"
    },
    {
        nome: "Godzilla II: O Rei dos Monstros",
        genero: "Ação / Ficção Científica",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/82f2c03552a89ff038844a5f8a02b10b21c661ca61312f111636a5df527bce49.jpg"
    },
    {
        nome: "Godzilla vs Kong",
        genero: "Ação / Ficção Científica",
        imagem: "https://play-lh.googleusercontent.com/22EEHQXmJ59zNDb4NV5ofkFfpswyIVdQazwh2P9XsftVBVRSijLj7ij-cwSPCxsjw194bWW9vbseXjbTAP8=w240-h480-rw"
    },
    {
        nome: "Godzilla e Kong: O Novo Império",
        genero: "Ação / Ficção Científica",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/fb1de10f45a26fb72e3044ffee85c5e782433fcb44e48955b8d6eacebccc97d4.jpg"
    },
    {
        nome: "Godzilla: Minus One",
        genero: "Ação / Drama",
        imagem: "https://m.media-amazon.com/images/I/81iDO2BxPJL._AC_UF1000,1000_QL80_.jpg"
    },
    {
        nome: "The Chosen",
        genero: "Drama Histórico",
        imagem: "https://br.web.img2.acsta.net/pictures/23/08/22/16/44/1620470.jpg"
    },
    {
        nome: "Riverdale",
        genero: "Drama / Mistério",
        imagem: "https://image.tmdb.org/t/p/w500/wRbjVBdDo5qHAEOVYoMWpM58FSA.jpg"
    },
        {
        nome: "True Detective",
        genero: "Crime / Mistério",
        imagem: "https://image.tmdb.org/t/p/w500/cuV2O5ZyDLHSOWzg3nLVljp1ubw.jpg"
    },
    {
        nome: "Twin Peaks",
        genero: "Mistério / Suspense",
        imagem: "https://m.media-amazon.com/images/M/MV5BMTExNzk2NjcxNTNeQTJeQWpwZ15BbWU4MDcxOTczOTIx._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "From",
        genero: "Terror / Mistério",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBXbpnQju5vmFHcil-bVG_FzhymNb_NrLZlg&s"
    },
    {
        nome: "Vikings",
        genero: "Drama Histórico",
        imagem: "https://image.tmdb.org/t/p/w500/bQLrHIRNEkE3PdIWQrZHynQZazu.jpg"
    },
    {
        nome: "Yellowstone",
        genero: "Drama / Faroeste",
        imagem: "https://image.tmdb.org/t/p/w500/iqWCUwLcjkVgtpsDLs8xx8kscg6.jpg"
    },
    {
        nome: "Diários de um Vampiro",
        genero: "Fantasia / Romance",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/9/98/Temporada-1_%281%29.jpg/revision/latest?cb=20251117012649&path-prefix=pt-br"
    },
    {
        nome: "Teen Wolf",
        genero: "Fantasia / Drama",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/2/26/Teen_Wolf.jpg/revision/latest/scale-to-width-down/1200?cb=20230719093526&path-prefix=pt-br"
    },
    {
        nome: "Shameless",
        genero: "Drama / Comédia",
        imagem: "https://image.tmdb.org/t/p/w500/9akij7PqZ1g6zl42DQQTtL9CTSb.jpg"
    },
    {
        nome: "The Leftovers",
        genero: "Drama / Mistério",
        imagem: "https://br.web.img3.acsta.net/pictures/17/03/16/20/27/025041.jpg"
    },
    {
        nome: "A Sete Palmos",
        genero: "Drama",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQraWJ4BnrwIwYX6Ok-ZoV0QLoVNXa8btJ-QA&s"
    },
    {
        nome: "Succession",
        genero: "Drama",
        imagem: "https://image.tmdb.org/t/p/w500/7HW47XbkNQ5fiwQFYGWdw9gs144.jpg"
    },
    {
        nome: "John Wick: De Volta ao Jogo",
        genero: "Ação",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/e/e1/DeVoltaAoJogo.jpg/revision/latest/scale-to-width-down/1200?cb=20231031161122&path-prefix=pt-br"
    },
    {
        nome: "John Wick: Um Novo Dia Para Matar",
        genero: "Ação",
        imagem: "https://play-lh.googleusercontent.com/7vUMSxMaQo3vMV_cr0-9YuEIG7QNkqp3Ka0_4P5-Cvg4OBTucf0FIAH1RqJBqn7HGeQ=w240-h480-rw"
    },
    {
        nome: "John Wick 3: Parabellum",
        genero: "Ação",
        imagem: "https://cinema-em-cena.nyc3.cdn.digitaloceanspaces.com/reviews/1714/bE6XutmB6tcvzTHBx4JGJLlzouM.jpg"
    },
    {
        nome: "John Wick 4: Baba Yaga",
        genero: "Ação",
        imagem: "https://cinema-em-cena.nyc3.cdn.digitaloceanspaces.com/reviews/1828/rXTqhpkpj6E0YilQ49PK1SSqLhm.jpg"
    },
    {
        nome: "Bailarina: Do Universo de John Wick",
        genero: "Ação",
        imagem: "https://play-lh.googleusercontent.com/sOiBsPbvHOFonL5eEqF43Ra5XK3IPd3jrXrlCSXTYc1z9dU12ZsO5hJn9RWG4ZyQluzHMCmb8v4KejVj8bed"
    },
    {
        nome: "House of Cards",
        genero: "Drama Político",
        imagem: "https://image.tmdb.org/t/p/w500/hKWxWjFwnMvkWQawbhvC0Y7ygQ8.jpg"
    },
    {
        nome: "Anônimo",
        genero: "Ação / Suspense",
        imagem: "https://m.media-amazon.com/images/M/MV5BYmEwYTc3OGMtYTk4OS00MTk5LTg5NzktNjMwOTg1M2E2MTNmXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Anônimo 2",
        genero: "Ação / Suspense",
        imagem: "https://br.web.img2.acsta.net/img/c4/b5/c4b501b469a8427d3b31e026a3e2c60a.jpg"
    },
    {
        nome: "Prison Break: Em Busca da Verdade",
        genero: "Crime / Ação",
        imagem: "https://image.tmdb.org/t/p/w500/5E1BhkCgjLBlqx557Z5yzcN0i88.jpg"
    },
    {
        nome: "Banshee",
        genero: "Crime / Ação",
        imagem: "https://image.tmdb.org/t/p/original/ma6OzGg1yoNqeCiddqEnXRyOYUt.jpg"
    },
    {
        nome: "A Escuta",
        genero: "Crime / Drama",
        imagem: "https://image.tmdb.org/t/p/w500/4lbclFySvugI51fwsyxBTOm4DqK.jpg"
    },
    {
        nome: "The Americans: Rede de Espionagem",
        genero: "Drama / Espionagem",
        imagem: "https://veja.abril.com.br/wp-content/uploads/2016/11/s1ta-cartaz-413x620.jpg?quality=70&strip=all%201388032&w=720&crop=1"
    },
    {
        nome: "Rambo: Programado Para Matar",
        genero: "Ação / Guerra",
        imagem: "https://play-lh.googleusercontent.com/rjrGKxoGu_EM4PSEvrESHytEBx9RNFd1dZHzVE95x8Fn7lR4OfqeMgqq6VSSKjrUnJ0U"
    },
    {
        nome: "Rambo II: A Missão",
        genero: "Ação / Guerra",
        imagem: "https://br.web.img3.acsta.net/img/91/9c/919cc09a4f12bc51af017c9c1313faa6.jpg"
    },
    {
        nome: "Rambo III",
        genero: "Ação / Guerra",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTT2zonxbk_MR_K4zLESSv4DRNrT84KTjMcYw&s"
    },
    {
        nome: "Rambo IV",
        genero: "Ação / Guerra",
        imagem: "https://http2.mlstatic.com/D_NQ_NP_792878-MLB50708558418_072022-O.webp"
    },
    {
        nome: "Rambo: Até o Fim",
        genero: "Ação / Guerra",
        imagem: "https://s2-globo-play.glbimg.com/ng8wwbh1AkYlGnlaUp4OXUBjk2A=/362x536/https://s2-globo-play.glbimg.com/TGcD1PAihm_qwyOuiXbJVmONnWQ=/https://s2.glbimg.com/5Tr7IbFk03_n5-QkhGFHmDTCFCg=/i.s3.glbimg.com/v1/AUTH_c3c606ff68e7478091d1ca496f9c5625/internal_photos/bs/2021/4/X/x5jXl5RyyD4rlYSIqJYA/4504125-poster.jpg"
    },
    {
        nome: "Yellowjackets",
        genero: "Suspense / Drama",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRJsPvDAmCS8GJOcH2PB7MB9NBiThKOfhHlQ&s"
    },
    {
        nome: "Luther",
        genero: "Crime / Suspense",
        imagem: "https://www.papodecinema.com.br/wp-content/uploads/2022/06/20220606-luther-papo-de-cinema-cartaz-teaser.webp"
    },
    {
        nome: "Sherlock",
        genero: "Mistério / Investigação",
        imagem: "https://image.tmdb.org/t/p/w500/7WTsnHkbA0FaG6R9twfFde0I9hl.jpg"
    },
    {
        nome: "Sherlock Holmes",
        genero: "Mistério / Ação",
        imagem: "https://i.pinimg.com/736x/04/37/7e/04377e17d4ee3bca9c2e32b7859e1cfa.jpg"
    },
    {
        nome: "Sherlock Holmes: O Jogo das Sombras",
        genero: "Mistério / Ação",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/655a3800f867508deda9e0f46ecf1aba01faead4dd851e137114667a9037de96.jpg"
    },
    {
        nome: "Sr. Sherlock Holmes",
        genero: "Drama / Mistério",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/0b058f3cbf753788bbcf3d628f4a1e03928ca6a25c6a2dd700224219ca861c9a.jpg"
    },
    {
        nome: "Enola Holmes",
        genero: "Mistério / Aventura",
        imagem: "https://br.web.img2.acsta.net/pictures/20/08/18/16/25/0872062.jpg"
    },
    {
        nome: "Enola Holmes 2",
        genero: "Mistério / Aventura",
        imagem: "https://m.media-amazon.com/images/M/MV5BZjRjZjZhNzUtMDQyMC00OWZmLWIzMjQtZDM2OWRhNzgwOGU2XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Gossip Girl: A Garota do Blog",
        genero: "Drama",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/2/26/Gossip_Girl_-_A_Garota_do_Blog.jpg/revision/latest?cb=20241029224916&path-prefix=pt-br"
    },
    {
        nome: "Gossip Girl (2021)",
        genero: "Drama",
        imagem: "https://m.media-amazon.com/images/M/MV5BNzcwZTQ3YjEtMjFhOS00MDQyLWE3MDQtMDNhMGU2MDIyNzcwXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Forrest Gump: O Contador de Histórias",
        genero: "Drama",
        imagem: "https://public-website-assets.paramountpictures.com/paramount2025/s3fs-public/styles/poster_medium/public/forrestgump_2019update_en_800x1200.jpg?itok=wqyuMS2H"
    },
    {
        nome: "O Show de Truman: O Show da Vida",
        genero: "Drama / Comédia",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/b0989034b43438bfe2e0afa6a36a471885e366dac8b79ea247241daf970b31be.jpg"
    },
    {
        nome: "Reacher",
        genero: "Ação / Crime",
        imagem: "https://www.papodecinema.com.br/wp-content/uploads/2022/02/20220204-reacher-papo-de-cinema-cartaz-teaser.webp"
    },
    {
        nome: "Jovens Bruxas",
        genero: "Fantasia / Terror",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJGF6s3ruzj6ZPEBG-FJGR3oNqpolN85arbw&s"
    },

    {
        nome: "Jovens Bruxas: Nova Geração",
        genero: "Fantasia / Terror",
        imagem: "https://br.web.img3.acsta.net/pictures/18/08/29/09/54/3597778.jpg"
    },
    {
        nome: "Rocky: Um Lutador",
        genero: "Drama / Esporte",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/7c71243f861d2dc19512a2ecf8e7a152a7abaae25a5e87e8bc640998ee7d7b70.jpg"
    },
    {
        nome: "Rocky II: A Revanche",
        genero: "Drama / Esporte",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRM5sYx0G45Z7NIFeyDcBGWPRLWU_LJUp8OLw&s"
    },
    {
        nome: "Rocky III: O Desafio Supremo",
        genero: "Drama / Esporte",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/e94fff9a83969c4ce775b69041966c61690af36450352180782379c9aadf2c39.jpg"
    },
    {
        nome: "Rocky IV",
        genero: "Drama / Esporte",
        imagem: "https://m.media-amazon.com/images/I/51R97BQTCYL._AC_UF894,1000_QL80_.jpg"
    },
    {
        nome: "Rocky V",
        genero: "Drama / Esporte",
        imagem: "https://m.media-amazon.com/images/I/416VQK30D1L._AC_UF894,1000_QL80_.jpg"
    },
    {
        nome: "Rocky Balboa",
        genero: "Drama / Esporte",
        imagem: "https://br.web.img3.acsta.net/c_310_420/medias/nmedia/18/91/95/32/20171186.jpg"
    },
    {
        nome: "Creed: Nascido Para Lutar",
        genero: "Drama / Esporte",
        imagem: "https://play-lh.googleusercontent.com/wmoGywGp-RbCAiselmTTId_Jr84cepHTpLWD4eIEmRG4Dh0Dz7Dj90uDU5ehkZ0cR68x=w240-h480-rw"
    },
    {
        nome: "Creed II",
        genero: "Drama / Esporte",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSaLGiQRESAGlVMA_T4jaRb99VnQYikE2ppSg&s"
    },
    {
        nome: "Creed III",
        genero: "Drama / Esporte",
        imagem: "https://images.justwatch.com/poster/304846634/s166/creed-iii.jpg"
    },
    {
        nome: "Bridgerton",
        genero: "Drama / Romance",
        imagem: "https://image.tmdb.org/t/p/w500/luoKpgVwi1E5nQsi7W0UuKHu2Rq.jpg"
    },
    {
        nome: "Euphoria",
        genero: "Drama",
        imagem: "https://image.tmdb.org/t/p/w500/jtnfNzqZwN4E32FGGxx1YZaBWWf.jpg"
    },
    {
        nome: "Orange is the New Black",
        genero: "Drama / Comédia",
        imagem: "https://cinepop.com.br/wp-content/uploads/2016/05/Orangeisthenewblack.jpg"
    },
    {
        nome: "O Exterminador do Futuro",
        genero: "Ficção Científica / Ação",
        imagem: "https://br.web.img3.acsta.net/medias/nmedia/18/92/90/99/20224665.jpg"
    },
    {
        nome: "O Exterminador do Futuro 2: O Julgamento Final",
        genero: "Ficção Científica / Ação",
        imagem: "https://br.web.img2.acsta.net/medias/nmedia/18/92/91/08/20224693.jpg"
    },
    {
        nome: "O Exterminador do Futuro 3: A Rebelião das Máquinas",
        genero: "Ficção Científica / Ação",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/a21257e318c1007830b7bc8890c6425f52c2676238506fecabf8ee86e6a0c48b.jpg"
    },
    {
        nome: "O Exterminador do Futuro: A Salvação",
        genero: "Ficção Científica / Ação",
        imagem: "https://m.media-amazon.com/images/M/MV5BOGQ4YjFjOTUtZDE3OS00ZThlLThlNWItYzQxNzM2Y2VjZjViXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "O Exterminador do Futuro: Gênesis",
        genero: "Ficção Científica / Ação",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/6a13dfe72cd02ae53c26f226c2529f789eea77a9f9c3bb3e9240bb71baf2d366.jpg"
    },
    {
        nome: "O Exterminador do Futuro: Destino Sombrio",
        genero: "Ficção Científica / Ação",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyq6kWJkFApX7oCxsd_nWsnF22tn5Bfl6Maw&s"
    },
    {
        nome: "Revenge",
        genero: "Drama / Suspense",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqCyiJ6iPto6m78YnkHFfBW2nTCQYOD_zh4Q&s"
    },
    {
        nome: "Escândalos - Os Bastidores do Poder",
        genero: "Drama Político",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/5/56/Scandal_Temporada_6.jpg"
    },
    {
        nome: "Spartacus",
        genero: "Ação / Drama Histórico",
        imagem: "https://image.tmdb.org/t/p/original/vG6bu35tAQYsrWpka1DAAYkoxJa.jpg"
    },
    {
        nome: "Matrix",
        genero: "Ficção Científica / Ação",
        imagem: "https://br.web.img2.acsta.net/medias/nmedia/18/91/08/82/20128877.JPG"
    },
    {
        nome: "Animatrix",
        genero: "Animação / Ficção Científica",
        imagem: "https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p32109_p_v12_af.jpg"
    },
    {
        nome: "Matrix Reloaded",
        genero: "Ficção Científica / Ação",
        imagem: "https://m.media-amazon.com/images/I/516bOr6Vr4L._AC_UF1000,1000_QL80_.jpg"
    },
    {
        nome: "Matrix Revolutions",
        genero: "Ficção Científica / Ação",
        imagem: "https://play-lh.googleusercontent.com/GWC536MbWKz6LhWNPOYyBvLyqWqq2Ki1jXDRWI6g82_Xh2yZA6YIAPt-Gb3AnMdVDo6Gft899OqdLlAeWsI"
    },
    {
        nome: "Matrix Resurrections",
        genero: "Ficção Científica / Ação",
        imagem: "https://play-lh.googleusercontent.com/_ljfaZvwK-FOWdYCPKd4uV4OkUAmEs2EWOt0CYo1DK7Yici5LQKIfQja_3vxaYBADe-rdb-NFPsqCuWB_PE"
    },
    {
        nome: "11.22.63",
        genero: "Drama / Ficção Científica",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/b/b9/11.22.63.jpg"
    },
    {
        nome: "Tubarão",
        genero: "Terror / Suspense",
        imagem: "https://m.media-amazon.com/images/M/MV5BMjI5MDU5NmQtYmZhYi00YzRmLWJmNWQtNzNkMDM3YmExYmEzXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Tubarão 2",
        genero: "Terror / Suspense",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/ce71367ed236fbe34df19e77caab378f1edf697f7bc2e671953018d11769f5d7.jpg"
    },
    {
        nome: "Tubarão 3",
        genero: "Terror / Suspense",
        imagem: "https://m.media-amazon.com/images/M/MV5BNmUyNjYyODItODRmMS00NzIzLTgyY2EtNWIzMDczODc0NjJjXkEyXkFqcGc@._V1_QL75_UX190_CR0,2,190,281_.jpg"
    },
    {
        nome: "Tubarão 4 - A Vingança",
        genero: "Terror / Suspense",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/bfd613077d035c448c4db5b7971c029701e5018c6be0fd904b2ce01316f40a0e.jpg"
    },
    {
        nome: "O Homem do Castelo Alto",
        genero: "Ficção Científica / Drama",
        imagem: "https://image.tmdb.org/t/p/original/22Ig8twy2ZGxy9KxRKyGMrJcXNu.jpg"
    },
    {
        nome: "A Hora do Rush",
        genero: "Ação / Comédia",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/66be54d1ba7addf250f2d3a28861f40dd5402fe8bd6057783bc0ac566935df5c.jpg"
    },
    {
        nome: "A Hora do Rush 2",
        genero: "Ação / Comédia",
        imagem: "https://cinema-em-cena.nyc3.cdn.digitaloceanspaces.com/reviews/1365/q8tqJRz8MQ5CS0gtlVB1CH12Wvv.jpg"
    },
    {
        nome: "A Hora do Rush 3",
        genero: "Ação / Comédia",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/1a74b334b606050587232b8b01d5ae7b2f27f878e0f499b31978b46d29c2a9b2.jpg"
    },
    {
        nome: "Ruptura",
        genero: "Ficção Científica / Suspense",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsWzHnFlW1v72VxaqbcHFa9sIxQQ6rn_Q2Dw&s"
    },
    {
        nome: "Fargo",
        genero: "Crime / Drama",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4GgamyiH3IX8PMV7-xn5lTWoyQsnKb-2oBQ&s"
    },
    {
        nome: "Os Caça-Fantasmas",
        genero: "Comédia / Fantasia",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/6/66/Os_ca%C3%A7a_fantasmas_1984.jpg/revision/latest?cb=20240905184524&path-prefix=pt-br"
    },
    {
        nome: "Os Caça-Fantasmas 2",
        genero: "Comédia / Fantasia",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/113e89cc0663574a9d7469ee97c72b1a3fa4975693007d1382b266ba26007523.jpg"
    },
    {
        nome: "Os Caça-Fantasmas (2016)",
        genero: "Comédia / Fantasia",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/9f6f8fe0a586d889e125e7ba730b240090ec1e8f77ebee9570c440ecb4811e14.jpg"
    },
    {
        nome: "Os Caça-Fantasmas: Mais Além",
        genero: "Comédia / Fantasia",
        imagem: "https://www.sonypictures.com.br/sites/brazil/files/2022-01/DP_6388733_GhostbustersAfterlife_2021_ITUNES_LSR_2000x3000_BR_thumbnail_xlarge.jpg"
    },
    {
        nome: "Os Caça-Fantasmas: Apocalipse de Gelo",
        genero: "Comédia / Fantasia",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/170b9beb04d3ebcb76f623592436348910853b63fb5735d4da9b5a0523c3f39b.jpg"
    },
    {
        nome: "Halo",
        genero: "Ficção Científica / Ação",
        imagem: "https://image.tmdb.org/t/p/w500/eO0QV5qJaEngP1Ax9w3eV6bJG2f.jpg"
    },
    {
        nome: "De Volta Para o Futuro",
        genero: "Ficção Científica / Aventura",
        imagem: "https://m.media-amazon.com/images/M/MV5BZDcyNmYxN2QtMmViZS00NTQ4LTlhZTAtZjc4MzY2Yjg0M2ZmXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "De Volta Para o Futuro Parte II",
        genero: "Ficção Científica / Aventura",
        imagem: "https://br.web.img2.acsta.net/medias/nmedia/18/92/91/43/20224859.jpg"
    },
    {
        nome: "De Volta Para o Futuro Parte III",
        genero: "Ficção Científica / Aventura",
        imagem: "https://s2-globo-play.glbimg.com/-nQ3AFFtzbXhjg6Cn-e8ASp-M8A=/362x536/https://s2-globo-play.glbimg.com/ZAR9-qYeVFxiBfrydHx2Y0kHFmE=/https://s2.glbimg.com/OnhNCvob-V5HIfU4eH48vf_fs74=/i.s3.glbimg.com/v1/AUTH_c3c606ff68e7478091d1ca496f9c5625/internal_photos/bs/2025/h/5/ZcBurASuydwkunRK4jrA/2025-4640-de-volta-para-o-futuro-iii-poster.jpg"
    },
    {
        nome: "Pluribus",
        genero: "Ficção Científica",
        imagem: "https://acdn-us.mitiendanube.com/stores/004/687/740/products/pos-04502-a4c0a4dd046a4967cc17629722155535-1024-1024.webp"
    },
    {
        nome: "Gente Grande",
        genero: "Comédia",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/28ba30adb15abcf10253d4c9e07575a206dfd89e48c37714b5f8603ce1575bf9.jpg"
    },
    {
        nome: "Gente Grande II",
        genero: "Comédia",
        imagem: "https://play-lh.googleusercontent.com/HTKDzJrIMbuRNLMeDd_siXis4lW3sllGcHvF4IbOBsDug6zLthQr7whJNbk0w_Uj_3Kl"
    },
    {
        nome: "Juntos e Misturados",
        genero: "Comédia / Romance",
        imagem: "https://s2-globo-play.glbimg.com/gxZJdL7qYdDXtd7K64WRPyJq8IE=/362x536/https://s2-globo-play.glbimg.com/WTRMc3FuWlEgqvJpfPBq6UEQoo8=/https://s2.glbimg.com/dYyrhvS-XzhqbxdhRLdEVb76ywk=/i.s3.glbimg.com/v1/AUTH_c3c606ff68e7478091d1ca496f9c5625/internal_photos/bs/2026/t/W/Xa7IASQQaHjOSPFAyYvA/11859099-poster.jpg"
    },
    {
        nome: "Um Maluco no Golfe",
        genero: "Comédia",
        imagem: "https://http2.mlstatic.com/D_NQ_NP_729596-MLB88633470655_072025-O.webp"
    },
    {
        nome: "Um Maluco no Golfe 2",
        genero: "Comédia",
        imagem: "https://www.papodecinema.com.br/wp-content/uploads/2025/08/20250811-um-maluco-no-golfe-2.webp"
    },
    {
        nome: "Esposa de Mentirinha",
        genero: "Comédia / Romance",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/b27eaebc29f97831ca43bf4cd401b4871928ee908fbd800cb2f6ab11aab5d7c2.jpg"
    },
    {
        nome: "Pixels",
        genero: "Comédia / Ficção Científica",
        imagem: "https://play-lh.googleusercontent.com/mGBSQBd_tf6jYZdMF-495nPXKmGHgmh-XIgLcP4JISzSkYanspwrJ3ZkHLBXHFn1VVQ"
    },
    {
        nome: "Karatê Kid: A Hora da Verdade",
        genero: "Drama / Esporte",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/5081bde1c7670bf0f0f955e731d98bbf5e898b90975685d03ef1c9e0558db921.jpg"
    },
    {
        nome: "Karatê Kid 2: A Hora da Verdade Continua",
        genero: "Drama / Esporte",
        imagem: "https://static.wikia.nocookie.net/thekaratekid/images/f/f0/TheKarateKid2.jpg/revision/latest?cb=20260301015721g"
    },
    {
        nome: "Karatê Kid 3: O Desafio Final",
        genero: "Drama / Esporte",
        imagem: "https://play-lh.googleusercontent.com/p2DO5YYUu7U3DB6QGMjDTn7ovtKlcBfjzYhrU-Ru-QkSOH-GhWZ_MNCAiP3GOhZtb0Nb-4Bc0wvSYTVw6Ho"
    },
    {
        nome: "Karatê Kid 4: A Nova Aventura",
        genero: "Drama / Esporte",
        imagem: "https://www.papodecinema.com.br/wp-content/uploads/2016/06/20190708-karatc3aa-kid-4-a-nova-aventura_capa01-1984-227x300.webp"
    },
    {
        nome: "Karatê Kid (2010)",
        genero: "Drama / Esporte",
        imagem: "https://www.sonypictures.ca/sites/canada/files/2025-05/DP_9732450_KARATEKID%2CTHE%282010%29_2000x3000LSR_Talent%2BSunsetKeyArt_1333x2000_thumbnail-min.jpg"
    },
    {
        nome: "Karatê Kid: Lendas",
        genero: "Drama / Esporte",
        imagem: "https://br.web.img3.acsta.net/img/6a/9e/6a9edfd55ce28ca6df541b983c2d9d25.jpg"
    },
    {
        nome: "Cobra Kai",
        genero: "Ação / Drama",
        imagem: "https://m.media-amazon.com/images/M/MV5BYjA3NDkwNzktNjJkYi00ODNhLWFhYzQtYzk5NjU4MDM0OWZmXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "All of Us Are Dead",
        genero: "Terror / Drama",
        imagem: "https://upload.wikimedia.org/wikipedia/en/2/24/All_of_Us_Are_Dead.jpeg"
    },
    {
        nome: "Gran Turismo: De Jogador a Corredor",
        genero: "Ação / Esporte",
        imagem: "https://www.sonypictures.com.br/sites/brazil/files/2023-10/SN_GT_1400x2100%20%281%29.png"
    },
    {
        nome: "Need for Speed: O Filme",
        genero: "Ação / Corrida",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/3585fe1d0fe989880a86908c00f0bcbacb41d2db9d7e093d29d2ca972a4f51b3.jpg"
    },
    {
        nome: "Assassin's Creed: O Filme",
        genero: "Ação / Ficção",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1l75Spivmprig8OW-2BCWNYr0bjw7n1qc6w&s"
    },
    {
        nome: "Jogador Nº 1",
        genero: "Ficção Científica / Aventura",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/85d407fde0fcd36bd51f3abe510063771a7f7cb31450fa6a5a5358f2cb1d10a1.jpg"
    },
    {
        nome: "O Chamado",
        genero: "Terror",
        imagem: "https://br.web.img2.acsta.net/pictures/14/12/02/19/31/398428.jpg"
    },
    {
        nome: "O Chamado 2",
        genero: "Terror",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/8/8e/542ed0e88o_chamado_2_poster.jpg/revision/latest?cb=20250811234023&path-prefix=pt-br"
    },
    {
        nome: "O Chamado 3",
        genero: "Terror",
        imagem: "https://play-lh.googleusercontent.com/CwtLY22kEFVqY2kh41KptrEZMqdESREkO955h-ftRMz7bZmIiXpYWFKQ0wen6YAGZOU=w240-h480-rw"
    },
    {
        nome: "Sexta-Feira 13",
        genero: "Terror",
        imagem: "https://m.media-amazon.com/images/M/MV5BZTFhMTFiMTMtMThiOS00NGExLWFlZTQtN2I4NGVjMzZlYWUzXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Sexta-Feira 13 - Parte 2",
        genero: "Terror",
        imagem: "https://m.media-amazon.com/images/M/MV5BMzA2YmZiY2YtZDgzZS00NDg2LWFhMjAtYzFhNjQxYTk3NWU4XkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Sexta-Feira 13 - Parte 3",
        genero: "Terror",
        imagem: "https://m.media-amazon.com/images/M/MV5BNWU4N2ExNmYtOTRiZi00YzFjLTk0OTQtODhmZjgzMWE2NGQwXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Sexta-Feira 13 - Capítulo Final",
        genero: "Terror",
        imagem: "https://m.media-amazon.com/images/M/MV5BN2M0NTkwYWYtZTRiMS00MThjLWJjMjAtNDgyYjcyMjI2YzdjXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Sexta-Feira 13 - Parte 5: Um Novo Começo",
        genero: "Terror",
        imagem: "https://m.media-amazon.com/images/M/MV5BZDg5NzMzOTgtYzA1NS00NzNlLTgyYjQtYzFhNWMwOTM3ZWU4XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Sexta-Feira 13 - Parte 6: Jason Vive",
        genero: "Terror",
        imagem: "https://m.media-amazon.com/images/M/MV5BMzlhYzI5ZmItNWIyMi00YzA2LTk5ZWEtMWY3MzFmNWRlYjVhXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Sexta-Feira 13 - Parte 7: A Matança Continua",
        genero: "Terror",
        imagem: "https://m.media-amazon.com/images/M/MV5BMDljY2ZlODUtZWQ1Zi00YTRmLWExNmMtYzRjNjY1ZDZhZDZjXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Sexta-Feira 13 - Parte 8: Jason Toma Manhattan",
        genero: "Terror",
        imagem: "https://m.media-amazon.com/images/M/MV5BYmNmMWJkZTQtODllZC00MDM4LTg3M2QtOTRmOTY1MGZmYTZlXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Jason Vai Para o Inferno - A Última Sexta-Feira",
        genero: "Terror",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/741f58fa599c05dd55047babdbe71c9a90b32ed7f48a1062684be5208e4222ec.jpg"
    },
    {
        nome: "Jason X",
        genero: "Terror / Ficção Científica",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/c7beced6bda465e2f32689d06572dbf5719d168214df0dfd133cd37fb0c02614.jpg"
    },
    {
        nome: "Freddy vs Jason",
        genero: "Terror",
        imagem: "https://m.media-amazon.com/images/I/61RKxfvV08L._AC_UF894,1000_QL80_.jpg"
    },
    {
        nome: "Sexta-Feira 13 (2009)",
        genero: "Terror",
        imagem: "https://preview.redd.it/what-did-you-think-of-friday-the-13th-2009-v0-zrsomq1ij0oe1.jpg?width=640&crop=smart&auto=webp&s=346460b3601ab43df36d77a83b2dd4f302f1218f"
    },
    {
        nome: "A Hora do Pesadelo",
        genero: "Terror",
        imagem: "https://m.media-amazon.com/images/M/MV5BYzkzOTJiYmEtN2UwZC00NDJhLThiZDgtYmZhNmU4MjZmM2Y5XkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "A Hora do Pesadelo 2: A Vingança de Freddy",
        genero: "Terror",
        imagem: "https://m.media-amazon.com/images/M/MV5BNWM4NWFlOGMtYmY0My00MDFhLWFiNDQtNjk3ODRhZGVlNjY0XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "A Hora do Pesadelo 3: Guerreiros dos Sonhos",
        genero: "Terror",
        imagem: "https://m.media-amazon.com/images/M/MV5BYjk1ZDVlMDMtZWVjNS00YTg3LWFhMmItMGI4N2ViNWIzM2QzXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "A Hora do Pesadelo 4: Mestre dos Sonhos",
        genero: "Terror",
        imagem: "https://m.media-amazon.com/images/M/MV5BMDZlY2ZjZWQtNzVkMi00MGQ3LTk3MjctZWRlOTViM2ZhNjc1XkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "A Hora do Pesadelo 5: O Maior Horror de Freddy",
        genero: "Terror",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/f829957aee9f3fb08ea4aae47bd502d078c4d29db32f763774e447a7d13118d2.jpg"
    },
    {
        nome: "A Hora do Pesadelo 6: Pesadelo Final - A Morte de Freddy",
        genero: "Terror",
        imagem: "https://m.media-amazon.com/images/M/MV5BYTQ4YTdlOTgtMmMzMy00YmVkLWI3MjEtNzVlZDM5Njc4MWQxXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "O Novo Pesadelo: O Retorno de Freddy Krueger",
        genero: "Terror",
        imagem: "https://m.media-amazon.com/images/M/MV5BYzdiYTcxMjEtZDI5ZC00YmZmLWJiMWItNTM1Y2Y1N2VlNDU5XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "A Hora do Pesadelo (2010)",
        genero: "Terror",
        imagem: "https://br.web.img3.acsta.net/medias/nmedia/18/87/31/89/19874266.jpg"
    },
    {
        nome: "1899",
        genero: "Mistério / Ficção Científica",
        imagem: "https://s2-g1.glbimg.com/S0UypOXBXV8PYcpravFbqEia1P4=/0x0:450x630/984x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_59edd422c0c84a879bd37670ae4f538a/internal_photos/bs/2022/I/v/7UJmBDTW2g8dwuXnFUHg/1899.jpg"
    },
    {
        nome: "O Domo - Prisão Invisível",
        genero: "Ficção Científica / Drama",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYTXfhZJ68L1DGJajBOsEI2ITNgtZMaIcRig&s"
    },
    {
        nome: "Velozes e Furiosos",
        genero: "Ação / Corrida",
        imagem: "https://br.web.img3.acsta.net/c_310_420/medias/nmedia/18/87/23/46/19873389.jpg"
    },
    {
        nome: "+ Velozes + Furiosos",
        genero: "Ação / Corrida",
        imagem: "https://m.media-amazon.com/images/M/MV5BZThkZmY4YjAtMjk0YS00YmFiLTkxODMtZjU3ZjU5NTMxNDU0XkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Velozes e Furiosos: Desafio em Tóquio",
        genero: "Ação / Corrida",
        imagem: "https://br.web.img2.acsta.net/pictures/210/383/21038387_20130909201408304.jpg"
    },
    {
        nome: "Velozes e Furiosos 4",
        genero: "Ação / Corrida",
        imagem: "https://br.web.img3.acsta.net/c_310_420/pictures/210/445/21044501_2013092621313492.jpg"
    },
    {
        nome: "Velozes e Furiosos 5: Operação Rio",
        genero: "Ação / Corrida",
        imagem: "https://cinemaweb.com.br/wp-content/uploads/2024/10/poster-velozes-furiosos-5-operacao-rio-2011.jpg"
    },
    {
        nome: "Velozes e Furiosos 6",
        genero: "Ação / Corrida",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/369134bdcfe54ac6feeecfdde3d6631e8133e90470dfb7890c84501fd8578f9e.jpg"
    },
    {
        nome: "Velozes e Furiosos 7",
        genero: "Ação / Corrida",
        imagem: "https://cinema-em-cena.nyc3.cdn.digitaloceanspaces.com/reviews/14/spydMyyD81HjGJVwZvjajkrWW1h.jpg"
    },
    {
        nome: "Velozes e Furiosos 8",
        genero: "Ação / Corrida",
        imagem: "https://cinemaweb.com.br/wp-content/uploads/2024/10/poster-velozes-furiosos-8-2017.jpg"
    },
    {
        nome: "Velozes e Furiosos: Hobbs & Shaw",
        genero: "Ação / Corrida",
        imagem: "https://play-lh.googleusercontent.com/3DT6mGWOjglKiASRPVICvuLLyOpgICM6tFLS3DX0q4Csi6q7umBiSo2D-hObIrqc1lE"
    },
    {
        nome: "Velozes e Furiosos 9",
        genero: "Ação / Corrida",
        imagem: "https://br.web.img3.acsta.net/c_310_420/pictures/21/04/14/19/06/3385237.jpg"
    },
    {
        nome: "Velozes e Furiosos 10",
        genero: "Ação / Corrida",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/c/c4/Fast_X.jpg/revision/latest?cb=20231108043705&path-prefix=pt-br"
    },
    {
        nome: "Mad Men: Inventando Verdades",
        genero: "Drama",
        imagem: "https://m.media-amazon.com/images/M/MV5BYTNjNjc5OWQtYjMxNC00MzEwLWIxM2UtNjU3NzhkNjZmNGI3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "007 Contra o Satânico Dr. No",
        genero: "Ação / Espionagem",
        imagem: "https://play-lh.googleusercontent.com/qH43fFRrw8KQFnqN0ENVioOL7b7xPtC7R3HFG1esRS-dtOW6zMmx0_TMxZi-jJgxYMyl"
    },
    {
        nome: "Moscou Contra 007",
        genero: "Ação / Espionagem",
        imagem: "https://www.papodecinema.com.br/wp-content/uploads/2015/05/20200925-moscou-contra-007-papo-de-cinema-cartaz.webp"
    },
    {
        nome: "007 Contra Goldfinger",
        genero: "Ação / Espionagem",
        imagem: "https://www.papodecinema.com.br/wp-content/uploads/2015/05/20191217-poster.webp"
    },
    {
        nome: "007 Contra Chantagem Atômica",
        genero: "Ação / Espionagem",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/1f13141cb1a82ff580372170ca3d9e80ff61fafb76db572f15fa48db1714b7fc.jpg"
    },
    {
        nome: "Com 007 Só se Vive Duas Vezes",
        genero: "Ação / Espionagem",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSh-ecHI9memcrBkL8BJWTBR_jLHPIPJEkpIw&s"
    },
    {
        nome: "007 - Os Diamantes São Eternos",
        genero: "Ação / Espionagem",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/6cf983e0649f359601628fca35771fc5775177f20c27480259378374e7c4db5e.jpg"
    },
    {
        nome: "007 - O Serviço Secreto de Sua Majestade",
        genero: "Ação / Espionagem",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5Z0Br0l_NKrCIyym-YNLuYiGhhG9-ze45FQ&s"
    },
    {
        nome: "007 - Viva e Deixe Morrer",
        genero: "Ação / Espionagem",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQK44V3xljToymFLR0s-qjcjV2bxzwYLSrDMQ&s"
    },
    {
        nome: "007 Contra o Homem da Pistola de Ouro",
        genero: "Ação / Espionagem",
        imagem: "https://http2.mlstatic.com/D_NQ_NP_653902-MLB68821789024_032023-O.webp"
    },
    {
        nome: "007 - O Espião que me Amava",
        genero: "Ação / Espionagem",
        imagem: "https://br.web.img3.acsta.net/medias/nmedia/18/94/25/23/20313919.jpg"
    },
    {
        nome: "007 Contra o Foguete da Morte",
        genero: "Ação / Espionagem",
        imagem: "https://br.web.img2.acsta.net/medias/nmedia/18/90/74/47/20111225.jpg"
    },
    {
        nome: "007 - Somente Para Seus Olhos",
        genero: "Ação / Espionagem",
        imagem: "https://m.media-amazon.com/images/M/MV5BNWNlZGEyMTUtZGFkOC00M2EyLThiOGUtNWU3YTI4MDBmMTg5XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "007 Contra Octopussy",
        genero: "Ação / Espionagem",
        imagem: "https://play-lh.googleusercontent.com/3u2PatPh4nDI_lGdtq8xW4YXfosngfKGmEbuKNCl8J1UNXLsIXLSUzbl_PyUak750yU"
    },
    {
        nome: "007 - Na Mira dos Assassinos",
        genero: "Ação / Espionagem",
        imagem: "https://br.web.img3.acsta.net/medias/nmedia/18/90/48/62/20099033.jpg"
    },
    {
        nome: "007 - Marcado Para Morte",
        genero: "Ação / Espionagem",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDekZ5cnA_4cElv24rWSkmyRZR3EGHM9c6bA&s"
    },
    {
        nome: "007 - Permissão Para Matar",
        genero: "Ação / Espionagem",
        imagem: "https://br.web.img3.acsta.net/medias/nmedia/18/94/25/17/20313814.jpg"
    },
    {
        nome: "007 Contra GoldenEye",
        genero: "Ação / Espionagem",
        imagem: "https://m.media-amazon.com/images/M/MV5BOGQxNmYyY2YtZGIyNy00ODgxLThhZWEtZGIyNjJhYzFlOTllXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "007 - O Amanhã Nunca Morre",
        genero: "Ação / Espionagem",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-86TlT-KyE-9xQHzxyz9wowFfF3wBAwkCUg&s"
    },
    {
        nome: "007 - O Mundo Não é o Bastante",
        genero: "Ação / Espionagem",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOXM9G814E1T6xmFUjCT7rgOJAtVsDAAfCfQ&s"
    },
    {
        nome: "007 - Um Novo Dia Para Morrer",
        genero: "Ação / Espionagem",
        imagem: "https://br.web.img2.acsta.net/medias/nmedia/18/89/50/59/20304522.jpg"
    },
    {
        nome: "007 - Cassino Royale",
        genero: "Ação / Espionagem",
        imagem: "https://br.web.img3.acsta.net/c_310_420/medias/nmedia/18/87/25/50/19873596.jpg"
    },
    {
        nome: "007 - Quantum of Solace",
        genero: "Ação / Espionagem",
        imagem: "https://m.media-amazon.com/images/M/MV5BNmQ3NTk1ZDUtOTdlYi00NWI3LWFkYTctNmU1NTgyMzRlNzdhXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "007 - Operação Skyfall",
        genero: "Ação / Espionagem",
        imagem: "https://www.papodecinema.com.br/wp-content/uploads/2012/10/20180627-007-operacao-skyfall.webp"
    },
    {
        nome: "007 Contra Spectre",
        genero: "Ação / Espionagem",
        imagem: "https://m.media-amazon.com/images/M/MV5BNTQxYjYwNjQtOGZjOS00MmUxLWJhM2UtZjFhYjJkNjhkYzk3XkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "007 - Sem Tempo Para Morrer",
        genero: "Ação / Espionagem",
        imagem: "https://br.web.img3.acsta.net/c_310_420/pictures/19/10/05/16/20/4518067.jpg"
    },
    {
        nome: "Ozark",
        genero: "Drama / Crime",
        imagem: "https://resizing.flixster.com/WpM6gj21EIoYoyKLcbhkMp02KbY=/206x305/v2/https://resizing.flixster.com/3ko6zO6791p1QPOXHUI2eCwmHXQ=/ems.cHJkLWVtcy1hc3NldHMvdHZzZXJpZXMvMDIyOTBmN2QtMzM0Yi00ODUxLWE0MWYtMmViYWJiOGViZjRkLmpwZw=="
    },
    {
        nome: "1917",
        genero: "Guerra / Drama",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/bf49d560a26b1c7f988001ea1d5a8e107e15d34a32d8ae9fe2f6af6f2bda661f.jpg"
    },
    {
        nome: "Dunkirk",
        genero: "Guerra / Drama",
        imagem: "https://m.media-amazon.com/images/I/9101ShqfIqL._AC_UF1000,1000_QL80_.jpg"
    },
    {
        nome: "Nada de Novo no Front",
        genero: "Guerra / Drama",
        imagem: "https://br.web.img3.acsta.net/pictures/22/10/20/16/25/1413867.jpg"
    },
    {
        nome: "Mortal Kombat (1995)",
        genero: "Ação / Fantasia",
        imagem: "https://preview.redd.it/whats-the-general-opinion-on-the-1995-movie-is-it-the-best-v0-juhcr00gh1gf1.png?auto=webp&s=d3eaf8cc6a40a6be6a61aaeafea0ea48fb0471be"
    },
    {
        nome: "Mortal Kombat: A Aniquilação",
        genero: "Ação / Fantasia",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/aaaa6905957f881946bcbfa2de97ebaf12d95f73c7b80d1b9f609007f279658e.jpg"
    },
    {
        nome: "Mortal Kombat (2021)",
        genero: "Ação / Fantasia",
        imagem: "https://imusic.b-cdn.net/images/item/original/737/7333018019737.jpg?mortal-kombat-2021-mortal-kombat-dvd&class=scaled&v=1645742847"
    },
    {
        nome: "Mortal Kombat II",
        genero: "Ação / Fantasia",
        imagem: "https://ingresso-a.akamaihd.net/prd/img/movie/mortal-kombat-2/5e25856e-33f3-401b-8655-d8c016ffad1d.webp"
    },
    {
        nome: "Mortal Kombat Legends: A Vingança de Scorpion",
        genero: "Animação / Ação",
        imagem: "https://m.media-amazon.com/images/M/MV5BZjMzMjM5YmEtMTliOS00NWNhLWJiZmEtM2E2ODgyNTg1OGRjXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Mortal Kombat Legends: A Batalha dos Reinos",
        genero: "Animação / Ação",
        imagem: "https://media.themoviedb.org/t/p/w500/nILcbiddghZiSvNL6KWttqS7DzW.jpg"
    },
    {
        nome: "Mortal Kombat Legends: Cegueira Glacial",
        genero: "Animação / Ação",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyN_QsLj4GmGc8421Q_7gDcfnXYKBnQo9h_A&s"
    },
    {
        nome: "Mortal Kombat Legends: Cage Bom de Luta",
        genero: "Animação / Ação",
        imagem: "https://m.media-amazon.com/images/M/MV5BMjZkMmIzNjEtODIyNy00MTUyLTkwNGUtYzc5MTVhODRhZDliXkEyXkFqcGc@._V1_QL75_UX140_CR0,1,140,207_.jpg"
    },
    {
        nome: "Normal People",
        genero: "Drama / Romance",
        imagem: "https://m.media-amazon.com/images/M/MV5BYWUzNjQ2YmYtNWI3Yi00NzNmLWJjYWYtMDFiM2RjYjNjZWZmXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Crepúsculo",
        genero: "Romance / Fantasia",
        imagem: "https://play-lh.googleusercontent.com/SIPEI9XKzNb9E3Ax9q8JUiesWSGVuBSDlKFf1Ls3HWFzGMHXtekTolQmfQWK00fRv_tTCg"
    },
    {
        nome: "A Saga Crepúsculo: Lua Nova",
        genero: "Romance / Fantasia",
        imagem: "https://br.web.img3.acsta.net/medias/nmedia/18/87/89/73/19962668.jpg"
    },
    {
        nome: "A Saga Crepúsculo: Eclipse",
        genero: "Romance / Fantasia",
        imagem: "https://ingresso-a.akamaihd.net/prd/img/movie/a-saga-crepusculo-eclipse-relancamento/45bcaa3f-e617-4d5f-bfbc-88d2337dbf5a.webp"
    },
    {
        nome: "A Saga Crepúsculo: Amanhecer - Parte 1",
        genero: "Romance / Fantasia",
        imagem: "https://ingresso-a.akamaihd.net/prd/img/movie/a-saga-crepusculo-amanhecer-parte-1/bed086a2-61a3-4061-8d35-1947b798a67f.jpg"
    },
    {
        nome: "A Saga Crepúsculo: Amanhecer - Parte 2",
        genero: "Romance / Fantasia",
        imagem: "https://occ-0-8407-1001.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABTuBxBkuCQbsyrOrU_uVVzSrPvzfIomV2ixKl9Cz6r37InMOYTFfvE2ot91Gr86UoMpkBIZaGJ0GFW25NZbXzpa9Cw_NojoTkTaI.jpg?r=b5b"
    },
    {
        nome: "Backrooms: Um Não-Lugar",
        genero: "Terror / Mistério",
        imagem: "https://preview.redd.it/review-sincera-do-filme-das-backrooms-v0-ijaiznex5a4h1.jpeg?width=640&crop=smart&auto=webp&s=746955d0137bda2082416133d18dbe26cd32cc68"
    },
    {
        nome: "A Vingança de Jennifer",
        genero: "Terror / Suspense",
        imagem: "https://m.media-amazon.com/images/I/61rhbFhUQvL._AC_UF1000,1000_QL80_.jpg"
    },
    {
        nome: "Doce Vingança",
        genero: "Terror / Suspense",
        imagem: "https://play-lh.googleusercontent.com/Wu20Cj7Tz75TYTXX-d6lGYkOkpACD5U9hgrMEvxZyjk9bAwM8kLY4tpqh3LhmyvPRwQG"
    },
    {
        nome: "Doce Vingança 2",
        genero: "Terror / Suspense",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/147b9a0341137c1734bbc319d9fb741c2779a4965dcc018afd145cc8353f336c.jpg"
    },
    {
        nome: "Doce Vingança 3",
        genero: "Terror / Suspense",
        imagem: "https://m.media-amazon.com/images/M/MV5BMjQ2YzM3NDYtMjM2ZS00NmE4LTllMGItODZhMWYxOThmYTExXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Eu Cuspo no Seu Túmulo: Déjà Vu",
        genero: "Terror / Suspense",
        imagem: "https://m.media-amazon.com/images/I/71gg8R+AYPL._AC_UF894,1000_QL80_.jpg"
    },
    {
        nome: "Mad Max",
        genero: "Ação / Pós-Apocalíptico",
        imagem: "https://m.media-amazon.com/images/I/81IqhuxLz0L._AC_UF894,1000_QL80_.jpg"
    },
    {
        nome: "Mad Max 2: A Caçada Continua",
        genero: "Ação / Pós-Apocalíptico",
        imagem: "https://m.media-amazon.com/images/M/MV5BMDMxOWI5YjUtMjUwMy00ZjY1LTg2ZTQtZDYwNzk1ZWZhY2Q5XkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Mad Max Além da Cúpula do Trovão",
        genero: "Ação / Pós-Apocalíptico",
        imagem: "https://m.media-amazon.com/images/M/MV5BNzQyMmJhMmMtMDA0NS00N2Q1LTg2NDItNmQwMWE2MWEzMzk4XkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Mad Max: Estrada da Fúria",
        genero: "Ação / Pós-Apocalíptico",
        imagem: "https://play-lh.googleusercontent.com/4jEtcyD2lETV4XbD7Tz-epv7z4f9MK07hPNG1ZvwShJP1eIHg5rdDrDDNM8YMDQdR_hW6YbAPNDb0kydkg"
    },
    {
        nome: "Furiosa: Uma Saga Mad Max",
        genero: "Ação / Pós-Apocalíptico",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/9f7ecfe88069f2dee0cc98d2eef7cd02a281b8a79df01e3a44a6547ed041e298.jpg"
    },
    {
        nome: "Adolescência",
        genero: "Drama",
        imagem: "https://m.media-amazon.com/images/M/MV5BNWYxMjk0NTQtNTNiNi00MjNmLWIyNWQtNGIwMTE5NDRjZDdiXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Jogos Vorazes",
        genero: "Ação / Ficção Científica",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/ef5d74b3390d3e7d6c185319af66b40f847eeeb8c44dd35a3e31c5b43ec5058e._UR2000,3000_SX750_FMpng_.png"
    },
    {
        nome: "Jogos Vorazes: Em Chamas",
        genero: "Ação / Ficção Científica",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/9000632cc49fbcfa07d83995319b4311976ed90ee3f52a196e7ab74ff0e59f70.jpg"
    },
    {
        nome: "Jogos Vorazes: A Esperança - Parte 1",
        genero: "Ação / Ficção Científica",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/1282cae8cce2684af4af08ce9cb17af3fa30176d595177bb6ac71220bfd28645.jpg"
    },
    {
        nome: "Jogos Vorazes: A Esperança - Final",
        genero: "Ação / Ficção Científica",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/e19fd414d6323a403aa932534363facdbe8303149c3ea161a6e76811fb3112de._UR2000,3000_SX750_FMpng_.png"
    },
    {
        nome: "Jogos Vorazes: A Cantiga dos Pássaros e as Serpentes",
        genero: "Ação / Ficção Científica",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-N0x9nhHUsPL_bDFDx4eDlnPKYEn2AhIjQQ&s"
    },
    {
        nome: "Jogos Vorazes: Amanhecer na Colheita",
        genero: "Ação / Ficção Científica",
        imagem: "https://m.media-amazon.com/images/M/MV5BMjQxNmVlZjctY2Y4Zi00MjI0LWIzZTMtNDM0NDVkMjZhNmVhXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "The Newsroom",
        genero: "Drama",
        imagem: "https://m.media-amazon.com/images/M/MV5BNzk4ZjllMjktY2MyMy00N2M3LWFhYjYtM2FkY2YxMzkyNzgyXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Bird Box",
        genero: "Suspense / Terror",
        imagem: "https://i.pinimg.com/736x/11/7e/3c/117e3cbd33fff5bf72ba32fb974f1997.jpg"
    },
    {
        nome: "Bird Box Barcelona",
        genero: "Suspense / Terror",
        imagem: "https://m.media-amazon.com/images/M/MV5BZDkzZWQ1YjctNTUyZi00NmM4LTljNTEtNWFiMzQwM2YzNGZiXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Duna (1984)",
        genero: "Ficção Científica",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/9/90/Duna.Poster.jpg/revision/latest?cb=20240214150530&path-prefix=pt-br"
    },
    {
        nome: "Duna: Parte Um",
        genero: "Ficção Científica",
        imagem: "https://m.media-amazon.com/images/M/MV5BM2I1ZDY2N2ItY2EwMC00MGQ3LWIwMzgtNTE0ZTMzN2Q2Yzc4XkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Duna: Parte Dois",
        genero: "Ficção Científica",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/90c80da07375514e0a1da469c8a3c9662cdc8d0b7941de0079912f9a9c3b3687._UR2000,3000_CLs%7C2000,3000%7C/G/bundle/BottomRightCardGradient2x3.png,/G/01/digital/video/merch/subs/benefit-id/g-l/hbomaxus/logos/channels-logo-white-stacked.png%7C0,0,2000,3000+0,0,2000,3000+1754,2798,159,115_kvf5dac2982c70c457de7e22fc098a329b_SX750_FMjpg_.jpg"
    },
    {
        nome: "Merlin",
        genero: "Fantasia / Aventura",
        imagem: "https://m.media-amazon.com/images/M/MV5BNmI5NDgyZmQtNDc3YS00Mjg0LThmMzEtZjcyNzczOTJlYWY4XkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Missão Impossível",
        genero: "Ação / Espionagem",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSb-c1yZIbGNMmiUPEsuGl6W2QaDYeGag8m3A&s"
    },
    {
        nome: "Missão Impossível 2",
        genero: "Ação / Espionagem",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcN3m_uHbSJXu4gRhelpKjdYIjHucFERvmVA&s"
    },
    {
        nome: "Missão Impossível 3",
        genero: "Ação / Espionagem",
        imagem: "https://cinema-em-cena.nyc3.cdn.digitaloceanspaces.com/reviews/1322/wWrmbQ7pFmazFI2ZQt6IgUPsZTQ.jpg"
    },
    {
        nome: "Missão Impossível - Protocolo Fantasma",
        genero: "Ação / Espionagem",
        imagem: "https://www.papodecinema.com.br/wp-content/uploads/2011/12/20180621-missao-impossivel-4-capa-2.webp"
    },
    {
        nome: "Missão Impossível - Nação Secreta",
        genero: "Ação / Espionagem",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9Riw26tdZ0NvzfW4qZu5-DdJ81b9ks4h_eA&s"
    },
    {
        nome: "Missão Impossível - Efeito Fallout",
        genero: "Ação / Espionagem",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBTTpBPprYxVc6BEP_7Gr7kyaZ4LCNAVVTAg&s"
    },
    {
        nome: "Missão Impossível - Acerto de Contas Parte Um",
        genero: "Ação / Espionagem",
        imagem: "https://s2-globo-play.glbimg.com/xzKyzytkp6KOp_UQSZGxJdQ0nIc=/362x536/https://s2-globo-play.glbimg.com/Sp_ooskcO4XGMuiTanci8uNX6HQ=/https://s2.glbimg.com/-fNlhjizdDLPxlrerSl3QWLIaDQ=/i.s3.glbimg.com/v1/AUTH_c3c606ff68e7478091d1ca496f9c5625/internal_photos/bs/2025/6/W/Q48vPoRAAzkNrQlJmMSw/11847330-poster.jpg"
    },
    {
        nome: "Missão Impossível - Acerto Final",
        genero: "Ação / Espionagem",
        imagem: "https://cinema-em-cena.nyc3.cdn.digitaloceanspaces.com/reviews/1855/yKQjrwgEkPOGel3JKT2neJzu0jh.jpg"
    },
    {
        nome: "Pecadores",
        genero: "Terror / Suspense",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-YhUTcBS30OG-TDoN5q-PqyCX9oN2O0_RGg&s"
    },
    {
        nome: "Jogos Mortais",
        genero: "Terror / Suspense",
        imagem: "https://ingresso-a.akamaihd.net/prd/img/movie/jogos-mortais-2004/6a00394b-e074-4357-96a3-da80f7243c2b.webp"
    },
    {
        nome: "Jogos Mortais II",
        genero: "Terror / Suspense",
        imagem: "https://s2-globo-play.glbimg.com/BnkGfkp11vJ7pOTRo15IacqY5-s=/362x536/https://s2-globo-play.glbimg.com/s1PlU-OMnQXour2JRz2YLfip6jk=/https://s2.glbimg.com/RUXnA6ZOKuuO9dGIukKo5P0wjpM=/i.s3.glbimg.com/v1/AUTH_c3c606ff68e7478091d1ca496f9c5625/internal_photos/bs/2021/W/p/JEJ7v3Tuu1wuASOeW8iA/6349667-poster.jpg"
    },
    {
        nome: "Jogos Mortais III",
        genero: "Terror / Suspense",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQF7DZGu-gRRID5FKoAcSoOYJ4CVYOUgpy8pw&s"
    },
    {
        nome: "Jogos Mortais IV",
        genero: "Terror / Suspense",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrJ7yHKvRdWIXDxfobMSLp8LMe0G-6IVCYhg&s"
    },
    {
        nome: "Jogos Mortais V",
        genero: "Terror / Suspense",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRINj9cl0CKD7ojXh8LbaT4ABLLDgUA3BgmRQ&s"
    },
    {
        nome: "Jogos Mortais VI",
        genero: "Terror / Suspense",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/e8b4d5ca515a693aeacb3034d7310ca3ee6c40ce1ec4e8efdda98777189a958b.jpg"
    },,
    {
        nome: "Jogos Mortais: O Final",
        genero: "Terror / Suspense",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/0/05/Jogos_Mortais_O_Final.jpg/revision/latest?cb=20220831014805&path-prefix=pt-br"
    },
    {
        nome: "Jogos Mortais: Jigsaw",
        genero: "Terror / Suspense",
        imagem: "https://play-lh.googleusercontent.com/UxtpXBZny20T-ExTTPImRXfnR7z33Q2DqUge3pIBBAgg-fA-R44TQWa8ViNzO7KG54E"
    },
    {
        nome: "Espiral: O Legado dos Jogos Mortais",
        genero: "Terror / Suspense",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/51beba6c066859953687766a288637f56b6a27d72e04286e3777e013c753a48c.jpg"
    },
    {
        nome: "Jogos Mortais X",
        genero: "Terror / Suspense",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/58301b9d92692d0104c002577b88d7d8d6cf62751012ccc35cf96de392b20626.jpg"
    },
    {
        nome: "Percy Jackson e o Ladrão de Raios",
        genero: "Fantasia / Aventura",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/c/c8/Percy_Jackson_e_o_Ladr%C3%A3o_de_Raios.png/revision/latest?cb=20240117182809&path-prefix=pt-br"
    },
    {
        nome: "Percy Jackson e o Mar de Monstros",
        genero: "Fantasia / Aventura",
        imagem: "https://br.web.img2.acsta.net/pictures/210/168/21016896_20130701202610322.jpg"
    },
    {
        nome: "Percy Jackson e os Olimpianos",
        genero: "Fantasia / Série",
        imagem: "https://br.web.img3.acsta.net/pictures/23/09/19/19/30/0716803.jpg"
    },
    {
        nome: "Terrifier - O Início",
        genero: "Terror",
        imagem: "https://m.media-amazon.com/images/M/MV5BOWY2Njk4YmYtZjVmZC00NjgzLWFlOGMtMzY1ZTFkZDgxZmY5XkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Terrifier",
        genero: "Terror",
        imagem: "https://m.media-amazon.com/images/M/MV5BMjAwNTNmZWMtMzIyOC00YTUxLTg2Y2YtMTUxNmE5OGUzNGI2XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Terrifier 2",
        genero: "Terror",
        imagem: "https://play-lh.googleusercontent.com/LuoVyevnQanh01MQ5hllBmmYYzycODt_hbdiHab6JBKeuuYBpFhxUjB4qXD1dsDefitLsg8f_kfXzK-K7Q4"
    },
    {
        nome: "Terrifier 3",
        genero: "Terror",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRx2EU7GeGaqrfNGU2OFTgSr-E-eFVYKIuDBQ&s"
    },
    {
        nome: "O Poderoso Chefão",
        genero: "Crime / Drama",
        imagem: "https://play-lh.googleusercontent.com/ooMpCgZK3ftSd8b5z8pob30iilVw2sUf6V9DQoWPRd4UlvWhT-PJIJMgJEojH3WjTXt4srbfzUuEYu72J-Q"
    },
    {
        nome: "O Poderoso Chefão: Parte 2",
        genero: "Crime / Drama",
        imagem: "https://ingresso-a.akamaihd.net/prd/img/movie/o-poderoso-chefao-parte-ii/250f9c72-1e66-424d-a1dd-c309cf6800e6.webp"
    },
    {
        nome: "O Poderoso Chefão: Parte 3",
        genero: "Crime / Drama",
        imagem: "https://br.web.img2.acsta.net/medias/nmedia/18/90/93/36/20120970.jpg"
    },
    {
        nome: "Pânico (1996)",
        genero: "Terror",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/3b183edf8ba19260f95a15c9d9336307b8da73a5173c22dc627a7b1b38716e28.jpg"
    },
    {
        nome: "Pânico 2",
        genero: "Terror",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/a/a9/P%C3%A2nico_2.jpg/revision/latest?cb=20230512215229&path-prefix=pt-br"
    },
    {
        nome: "Pânico 3",
        genero: "Terror",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqH0bxYGzd_AALF6sgPOYERlD6VyVNV5HuFg&s"
    },
    {
        nome: "Pânico 4",
        genero: "Terror",
        imagem: "https://2.bp.blogspot.com/-Nt4A6YnTqi0/TbI4oLLPE1I/AAAAAAAAASE/REnwL93wsNA/s1600/P%25C3%25A2nico+4.jpg"
    },
    {
        nome: "Pânico (2022)",
        genero: "Terror",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/e7957de943c2a9434760e2514c154703dc7671842cb4025c724fbc059224aeb2.jpg"
    },
    {
        nome: "Pânico 6",
        genero: "Terror",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/550d2350d8a9df77f8c3165373c0e10a3fdb7f3c152a30cfa488d5019819502a.jpg"
    },
    {
        nome: "Pânico 7",
        genero: "Terror",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/2c617b869a266562adc56ed96824a1651b5dbd550682195f855a5cad28973736.jpg"
    },
    {
        nome: "Todo Mundo em Pânico",
        genero: "Comédia",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/0/0a/Todomundoempanico.jpg/revision/latest?cb=20260125203304&path-prefix=pt-br"
    },
    {
        nome: "Todo Mundo em Pânico 2",
        genero: "Comédia",
        imagem: "https://static.wikia.nocookie.net/dublagempedia/images/8/82/549UoU38uoikbqgXG09rkkfIEWf.jpg/revision/latest/thumbnail/width/360/height/360?cb=20180625230156&path-prefix=pt-br"
    },
    {
        nome: "Todo Mundo em Pânico 3",
        genero: "Comédia",
        imagem: "https://m.media-amazon.com/images/M/MV5BOThhNmFkMTktODNjNS00NTEzLTk4ZDctZjkxZGM3ZjQ5ZDA1XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Todo Mundo em Pânico 4",
        genero: "Comédia",
        imagem: "https://m.media-amazon.com/images/M/MV5BMWExNzBkYzEtNTUwNi00NTBmLWFkMjgtZTJkNzhjNDNiNGFlXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Todo Mundo em Pânico 5",
        genero: "Comédia",
        imagem: "https://br.web.img2.acsta.net/c_310_420/pictures/210/061/21006150_20130515172540045.jpg"
    },
    {
        nome: "Todo Mundo em Pânico 6",
        genero: "Comédia",
        imagem: "https://shoppingcidadedasflores.com.br/wp-content/uploads/2026/06/TODO-MUNDO-EM-PANICO-6.webp"
    },
    {
        nome: "Maze Runner: Correr ou Morrer",
        genero: "Ficção Científica",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSupvI4b5EZkoMQyTsBzAtZffoCR9yJ_48DA&s"
    },
    {
        nome: "Maze Runner: Prova de Fogo",
        genero: "Ficção Científica",
        imagem: "https://br.web.img3.acsta.net/pictures/16/01/18/18/50/596680.jpg"
    },
    {
        nome: "Maze Runner: A Cura Mortal",
        genero: "Ficção Científica",
        imagem: "https://br.web.img3.acsta.net/pictures/17/12/01/14/42/5070907.jpg"
    },
    {
        nome: "Bohemian Rhapsody",
        genero: "Biografia / Música",
        imagem: "https://br.web.img2.acsta.net/pictures/18/08/24/21/29/2341995.jpg"
    },
    {
        nome: "Bob Marley: One Love",
        genero: "Biografia / Música",
        imagem: "https://br.web.img2.acsta.net/pictures/23/07/06/16/50/4093909.jpg"
    },
    {
        nome: "Michael (2026)",
        genero: "Biografia / Música",
        imagem: "https://br.web.img2.acsta.net/img/e9/f1/e9f1efa99c6af0bbe48871b6d0a299f9.jpg"
    },
    {
        nome: "Mamonas Assassinas - O Filme",
        genero: "Biografia / Comédia",
        imagem: "https://m.media-amazon.com/images/M/MV5BODMyYjMxMDktMTMxOS00YjFkLTk4Y2MtMmZkZjczNjVlMDk2XkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Resident Evil: O Hóspede Maldito",
        genero: "Ação / Terror",
        imagem: "https://m.media-amazon.com/images/M/MV5BOWIyOTNhNDAtNWFlMC00YTkzLTlkMTAtZmYyZDk1MWY1ZTY2XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Resident Evil: Apocalipse",
        genero: "Ação / Terror",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/d2a4ac99443375bf58904b817f3c4e63fd2de199ee143594675bf3a96af7c21f.jpg"
    },
    {
        nome: "Resident Evil: Extinção",
        genero: "Ação / Terror",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-t4cW5zxr3CMKcvomYDMdEXB9IpqHj1_l6w&s"
    },
    {
        nome: "Resident Evil: Recomeço",
        genero: "Ação / Terror",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/d92c36f47a8ec0e9f1f577b635e3419d834c50875beaed5edb2288c7456f6541.jpg"
    },
    {
        nome: "Resident Evil: Retribuição",
        genero: "Ação / Terror",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3Hh5__OYtc2N4d723B2uwmuBq-BQerhc--w&s"
    },
    {
        nome: "Resident Evil: O Capítulo Final",
        genero: "Ação / Terror",
        imagem: "https://play-lh.googleusercontent.com/Fq4WR9ygWnPBAH05Dcs-Qrf6OdEhA_Tgd8O7aPUrYEyJIULmxi7pUdyeExqPCYz_l85k"
    },
    {
        nome: "Resident Evil: Bem-Vindo a Raccoon City",
        genero: "Terror / Ação",
        imagem: "https://www.sonypictures.com.br/sites/brazil/files/2022-01/cartaz%20resident%20evil.JPG"
    },
    {
        nome: "Resident Evil: Degeneração",
        genero: "Animação / Terror",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/c/c5/RE_Degeneration.png"
    },
    {
        nome: "Resident Evil: Condenação",
        genero: "Animação / Terror",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/6/62/RE_Damnation.png"
    },
    {
        nome: "Resident Evil: Vendetta",
        genero: "Animação / Terror",
        imagem: "https://m.media-amazon.com/images/M/MV5BMTg0OTQ0ODY1N15BMl5BanBnXkFtZTgwNjkxNjI4MTI@._V1_.jpg"
    },
    {
        nome: "Resident Evil: Ilha da Morte",
        genero: "Animação / Terror",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/d6e97ec14c52de61ff59947d69583b68e8ac1ac9034ac1cc796690406d561932.jpg"
    },
    {
        nome: "Terror em Silent Hill",
        genero: "Terror",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/4efa3c6fa7457ef7d69b6d0f3683c36924c5717ed2d3e92ed40b982188a60ca7.jpg"
    },
    {
        nome: "Silent Hill: Revelação",
        genero: "Terror",
        imagem: "https://play-lh.googleusercontent.com/E3ahDx5_VkTv8lZTKYU9DJPbwMp2MHEVRJYYXA00eh05VHzGoT5iqvugMyEAqFUEnMtA"
    },
    {
        nome: "Return to Silent Hill",
        genero: "Terror",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcaoVzLRWaClhI7B1bRuRXwbFcaGWs16wo3Q&s"
    },
    {
        nome: "Locke & Key",
        genero: "Fantasia / Mistério",
        imagem: "https://m.media-amazon.com/images/M/MV5BNDg3YzU0YzItNTAwNC00MjNkLThhZmItNDI3NWY3ZDdhN2Q2XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Agente Noturno",
        genero: "Ação / Suspense",
        imagem: "https://br.web.img3.acsta.net/img/af/1c/af1cf0f88c0c5f68350e2e23c1a7f452.jpg"
    },
    {
        nome: "Toy Story",
        genero: "Animação",
        imagem: "https://cdn.shopify.com/s/files/1/0398/4202/1535/products/00719ToyStory_Blackstone__Rounded.png?v=1628182841"
    },
    {
        nome: "Toy Story 2",
        genero: "Animação",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/9/92/Toy_Story_2_-_Poster.jpg/revision/latest?cb=20230717110031&path-prefix=pt-br"
    },
    {
        nome: "Toy Story 3",
        genero: "Animação",
        imagem: "https://m.media-amazon.com/images/M/MV5BMTgxOTY4Mjc0MF5BMl5BanBnXkFtZTcwNTA4MDQyMw@@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Toy Story 4",
        genero: "Animação",
        imagem: "https://m.media-amazon.com/images/M/MV5BNDJhZDg4ZTctN2U3Yy00ODI3LTk0YzAtYjBkOWZiOWY1MTllXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Monstros S.A.",
        genero: "Animação",
        imagem: "https://static.wikia.nocookie.net/disney/images/4/44/Monstros_S.A._%282001%29_P%C3%B4ster.jpg/revision/latest?cb=20240311040627&path-prefix=pt-br"
    },
    {
        nome: "Universidade Monstros",
        genero: "Animação",
        imagem: "https://www.papodecinema.com.br/wp-content/uploads/2013/06/20190108-20372964.webp-r_1280_720-f.webp-q_x-xxyxx.webp"
    },
    {
        nome: "Origem dos Guardiões",
        genero: "Animação / Fantasia",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/7/76/A_Origem_dos_Guardi%C3%B5es_Poster_BR.jpg/revision/latest?cb=20250315211422&path-prefix=pt-br"
    },
    {
        nome: "Senhor dos Anéis: A Sociedade do Anel",
        genero: "Fantasia / Aventura",
        imagem: "https://br.web.img3.acsta.net/medias/nmedia/18/92/91/32/20224832.jpg"
    },
    {
        nome: "Senhor dos Anéis: As Duas Torres",
        genero: "Fantasia / Aventura",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/1514301f251bb73fe03b5f0845d030d1e490f4c99611fc2faa4c06a4fc6a6bd1.jpg"
    },
    {
        nome: "Senhor dos Anéis: O Retorno do Rei",
        genero: "Fantasia / Aventura",
        imagem: "https://cdn.awsli.com.br/2500x2500/2515/2515191/produto/2668231228e31c3de8c.jpg"
    },
    {
        nome: "O Senhor dos Anéis: Os Anéis do Poder",
        genero: "Fantasia / Aventura",
        imagem: "https://br.web.img3.acsta.net/c_310_420/pictures/22/10/05/09/42/3385930.jpg"
    },
    {
        nome: "Hobbit: Uma Jornada Inesperada",
        genero: "Fantasia / Aventura",
        imagem: "https://cinema-em-cena.nyc3.cdn.digitaloceanspaces.com/reviews/793/lZtmn2pLw1kgDYj4Ig4s3DYBQCD.jpg"
    },
    {
        nome: "Hobbit: A Desolação de Smaug",
        genero: "Fantasia / Aventura",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtScLea0hjNfZIol4IDg9F4paCGzfYcVamGA&s"
    },
    {
        nome: "Hobbit: A Batalha dos Cinco Exércitos",
        genero: "Fantasia / Aventura",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/22642abfeb570d5e3b0d1c77cf5711e8736f0c43b7fed03bc0829e84308529d5.jpg"
    },
    {
        nome: "Dexter",
        genero: "Drama / Crime",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqHiDARACwgAL6cvg_jmQfCAXh53nMWkPaIw&s"
    },
    {
        nome: "Dexter: Sangue Novo",
        genero: "Drama / Crime",
        imagem: "https://media.themoviedb.org/t/p/w500/v95YfP2MvoGOC7FrBD1v5nlWBHv.jpg"
    },
    {
        nome: "Dexter: Pecado Original",
        genero: "Drama / Crime",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJh0xqJfI3F-7R-d8ksFYQ9msn9XjRTSGjmw&s"
    },
    {
        nome: "Dexter: Ressurreição",
        genero: "Drama / Crime",
        imagem: "https://www.chippu.com.br/_next/image?url=https%3A%2F%2Fd2d7ho1ae66ldi.cloudfront.net%2FArquivoTitulos%2F1d1f8860-5e60-11f0-aa7d-b1a1e9a25cc3%2F600_dexter%2Bressurreicao.png&w=3840&q=75"
    },
    {
        nome: "Game of Thrones",
        genero: "Fantasia / Drama",
        imagem: "https://image.tmdb.org/t/p/w500/7WUHnWGx5OO145IRxPDUkQSh4C7.jpg"
    },
    {
        nome: "House of the Dragon",
        genero: "Fantasia / Drama",
        imagem: "https://image.tmdb.org/t/p/w500/z2yahl2uefxDCl0nogcRBstwruJ.jpg"
    },
    {
        nome: "O Cavaleiro dos Sete Reinos",
        genero: "Fantasia / Drama",
        imagem: "https://br.web.img3.acsta.net/img/19/6f/196f657665f846bb07a51e78a638f727.jpg"
    },
    {
        nome: "The Boys",
        genero: "Ação / Super-heróis",
        imagem: "https://acdn-us.mitiendanube.com/stores/004/687/740/products/pos-01608-4b0c8dcc61c72cc23a17182073353808-480-0.webp"
    },
    {
        nome: "Gen V",
        genero: "Ação / Super-heróis",
        imagem: "https://p2.trrsf.com/image/fget/cf/940/0/images.terra.com/2023/08/24/870564049-gen-v-2-prime-video.jpg"
    },
    {
        nome: "The Boys: Diabolical",
        genero: "Animação / Ação",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/6/67/The_Boys_-_Diabolico_-_Poster.webp/revision/latest/scale-to-width/360?cb=20230610172440&path-prefix=pt-br"
    },
    {
        nome: "The Walking Dead",
        genero: "Terror / Drama",
        imagem: "https://veja.abril.com.br/wp-content/uploads/2016/11/s1-cartaz91.jpg?quality=70&strip=all"
    },
    {
        nome: "Fear The Walking Dead",
        genero: "Terror / Drama",
        imagem: "https://br.web.img3.acsta.net/r_1280_720/pictures/17/04/05/11/36/568191.jpg"
    },
    {
        nome: "The Walking Dead: Dead City",
        genero: "Terror / Drama",
        imagem: "https://m.media-amazon.com/images/M/MV5BYWI0ZjgxYWYtODZmNi00ZWI0LWI4MmEtZDBmOTNmMTRlMjY0XkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "The Walking Dead: Daryl Dixon",
        genero: "Terror / Drama",
        imagem: "https://uploads.jovemnerd.com.br/wp-content/uploads/2023/08/the_walking_dead_daryl_dixon_cartaz_1__z39pf2t0.jpg"
    },
    {
        nome: "The Walking Dead: The Ones Who Live",
        genero: "Terror / Drama",
        imagem: "https://m.media-amazon.com/images/M/MV5BNzRkMzA5NDEtMjc5OC00ZTYxLWI0NmYtNTJjNjdhMTk0MTlhXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "The Walking Dead: World Beyond",
        genero: "Terror / Drama",
        imagem: "https://m.media-amazon.com/images/M/MV5BMjlmYjU3ODYtZDBlOS00NWI5LWFmOTMtNDhmZTQzMWFkYjkwXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Tales of the Walking Dead",
        genero: "Terror / Drama",
        imagem: "https://m.media-amazon.com/images/M/MV5BZmIyZjIwN2MtN2UwOC00MDA3LWFjMjMtNmUxMDk5YjY1ZTNkXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Jurassic Park: O Parque dos Dinossauros",
        genero: "Ficção Científica / Aventura",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/5/5a/Jurassic_Park_-_Parque_dos_Dinossauros_P%C3%B4ster.jpg/revision/latest?cb=20251213144951&path-prefix=pt-br"
    },
    {
        nome: "O Mundo Perdido: Jurassic Park",
        genero: "Ficção Científica / Aventura",
        imagem: "https://www.papodecinema.com.br/wp-content/uploads/2015/06/20180604-download.webp"
    },
    {
        nome: "Jurassic Park III",
        genero: "Ficção Científica / Aventura",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/7/75/Jurassic_Park_3_poster.jpg"
    },
    {
        nome: "Jurassic World: O Mundo dos Dinossauros",
        genero: "Ficção Científica / Aventura",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/03a3d466950e3a9dbdc7be8e3efc45e00b1fb2b5cd1e7d01e0933f0fcd0c24b3.jpg"
    },
    {
        nome: "Jurassic World: Reino Ameaçado",
        genero: "Ficção Científica / Aventura",
        imagem: "https://cinema-em-cena.nyc3.cdn.digitaloceanspaces.com/reviews/1689/pi23N55j5ezB2wvybgAFuSGrVHB.jpg"
    },
    {
        nome: "Jurassic World: Domínio",
        genero: "Ficção Científica / Aventura",
        imagem: "https://s2-gshow.glbimg.com/aOw35LfwSFzmrlh3De2XP857u3k=/0x0:1080x1350/984x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_e84042ef78cb4708aeebdf1c68c6cbd6/internal_photos/bs/2022/N/1/RMUZYUTHeDU9n86DXxmQ/jurassic-world-dominio.jpg"
    },
    {
        nome: "Jurassic World: Rebirth",
        genero: "Ficção Científica / Aventura",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/a/a5/Jurassic_World_Rebirth_poster.jpg"
    },
    {
        nome: "Jurassic World: Acampamento Jurássico",
        genero: "Animação / Aventura",
        imagem: "https://m.media-amazon.com/images/M/MV5BOTg0OWM1YWEtMDUzMC00NmE1LWJhZGUtMzdkMDg4MTM0ZDI5XkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Jurassic World: Teoria do Caos",
        genero: "Animação / Aventura",
        imagem: "https://m.media-amazon.com/images/M/MV5BMzAyZWU5MzAtMWUxNy00ODM3LTk1NmItYzU0M2VmNWU0NzFmXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Batman: O Filme (1966)",
        genero: "Ação / Super-heróis",
        imagem: "https://m.media-amazon.com/images/M/MV5BZWFjNTdlZjctZTRkNC00OTQ1LWI3NDktOWY0ZWZmNzFiOTNkXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Batman (1989)",
        genero: "Ação / Super-heróis",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtYg0EVnkX0dg5f2t3CJv1oSe-6kex70LOmQ&s"
    },
    {
        nome: "Batman: O Retorno",
        genero: "Ação / Super-heróis",
        imagem: "https://m.media-amazon.com/images/M/MV5BMzYzMTA2MjYtMmMzNS00ZGRkLWI3YmQtZjJiNTk3OWM1YTIyXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Batman Eternamente",
        genero: "Ação / Super-heróis",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/c/c3/Batman_forever_ver7.jpg"
    },
    {
        nome: "Batman & Robin",
        genero: "Ação / Super-heróis",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/9/9b/Batman_Robin_1997.jpg"
    },
    {
        nome: "Batman Begins",
        genero: "Ação / Super-heróis",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/1/1b/Batman_begins.jpg"
    },
    {
        nome: "Batman: O Cavaleiro das Trevas",
        genero: "Ação / Crime",
        imagem: "https://play-lh.googleusercontent.com/b0bqoD27ib25NwPutF8Kf740iiFQ53CKUz27VBQkCQtvSfhdWQtb8vwFxxn-SzI-5ZATXXkDwf2qPODkNQ"
    },
    {
        nome: "Batman: O Cavaleiro das Trevas Ressurge",
        genero: "Ação / Crime",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/a6b77517b0fe439a581b13a7d81cce7c8aef53bcb25e33d1320228789c23f114.jpg"
    },
    {
        nome: "The Batman",
        genero: "Ação / Crime",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/thumb/3/38/The_Batman_poster.jpg/250px-The_Batman_poster.jpg"
    },
    {
        nome: "Superman: O Filme (1978)",
        genero: "Ação / Super-heróis",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/thumb/e/e1/Superman_%281978%29_-_DVD.jpg/250px-Superman_%281978%29_-_DVD.jpg"
    },
    {
        nome: "Superman II: A Aventura Continua",
        genero: "Ação / Super-heróis",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSX5LpeTkchw_hxxZxSTg7xqlvvNAooA-ne7w&s"
    },
    {
        nome: "Superman III",
        genero: "Ação / Super-heróis",
        imagem: "https://br.web.img3.acsta.net/medias/nmedia/18/94/20/11/20309514.jpg"
    },
    {
        nome: "Superman IV: Em Busca da Paz",
        genero: "Ação / Super-heróis",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/23eafcc0bf1935c2f75d91a726c8f1f794796705c97f2991650cfbb69d4c4726.jpg"
    },
    {
        nome: "Superman: O Retorno",
        genero: "Ação / Super-heróis",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/0a5ffc0ac4242c272168446bf84394d28b56d5fccd3418f8fb93248ed1ba5fd3.jpg"
    },
    {
        nome: "Superman (2013)",
        genero: "Ação / Super-heróis",
        imagem: "https://m.media-amazon.com/images/M/MV5BY2NhYTljY2YtZmJkYS00Zjc2LTg2NDUtMmYxZGFhMjY4YTU0XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Superman (2025)",
        genero: "Ação / Super-heróis",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/c077277fb805649bb6785aabe2472a706b8e51a8dd629533a95cac955778d65a.jpg"
    },
    {
        nome: "Mulher-Maravilha",
        genero: "Ação / Super-heróis",
        imagem: "https://br.web.img2.acsta.net/pictures/17/03/10/19/41/580546.jpg"
    },
    {
        nome: "Mulher-Maravilha 1984",
        genero: "Ação / Super-heróis",
        imagem: "https://br.web.img3.acsta.net/pictures/20/06/23/20/57/4275033.jpg"
    },
    {
        nome: "Batman vs Superman: A Origem da Justiça",
        genero: "Ação / Super-heróis",
        imagem: "https://legadodadc.com.br/wp-content/uploads/2022/10/batman-vs-superman-a-origem-da-justica-legadodadc.webp"
    },
    {
        nome: "Aquaman",
        genero: "Ação / Fantasia",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/baf14d5f42be28495e578fd7ffa955891b5dff24fde744982efc7d53767db868.jpg"
    },
    {
        nome: "Aquaman 2: O Reino Perdido",
        genero: "Ação / Fantasia",
        imagem: "https://m.media-amazon.com/images/M/MV5BNDIzODdiNDEtOGZjZi00YzE2LWIzN2EtYjNjZDFhZTU2ZWNhXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "The Flash (2023)",
        genero: "Ação / Super-heróis",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/thumb/e/ee/The_Flash_%28filme%29_capa.jpg/250px-The_Flash_%28filme%29_capa.jpg"
    },
    {
        nome: "Shazam!",
        genero: "Ação / Comédia",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0zSDmArBzRcBwtV6MFU8hxjLB2cOncNTOqg&s"
    },
    {
        nome: "Shazam! Fúria dos Deuses",
        genero: "Ação / Comédia",
        imagem: "https://m.media-amazon.com/images/M/MV5BNTRiNzI5ZWMtNGU4OC00ZGY3LThmOGMtYzFhNjY2MzUwZWUwXkEyXkFqcGc@._V1_.jpgg"
    },
    {
        nome: "Lanterna Verde",
        genero: "Ação / Ficção Científica",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/6/68/The_Green_Lantern_poster.jpg"
    },
    {
        nome: "Adão Negro",
        genero: "Ação / Super-heróis",
        imagem: "https://agenciadenoticias.uniceub.br/wp-content/uploads/2022/10/4920_capa.jpg"
    },
    {
        nome: "Liga da Justiça",
        genero: "Ação / Super-heróis",
        imagem: "https://play-lh.googleusercontent.com/fZBupGDetPZvqmXjSFmykaEEwx2PV-tNwyUBvOeRxaBkU_jQVKaL4bxY1PhkEYnr2eErowUUmuOTyP52EDsU"
    },
    {
        nome: "Liga da Justiça de Zack Snyder",
        genero: "Ação / Super-heróis",
        imagem: "https://play-lh.googleusercontent.com/D94UbOIuhnCaqM6xk8v6td-B3NoHTRJR5l6FMDIqbJloU6clgPJ_U40IwZUiCwffI8i_htPsoo2j8DRxN90"
    },
    {
        nome: "Esquadrão Suicida",
        genero: "Ação / Super-heróis",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/c9a0077af7df91e213a562b553b813f52b01aa0ad2c4b96603c987e8dee4023c.jpg"
    },
    {
        nome: "Esquadrão Suicida 2",
        genero: "Ação / Comédia",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSI9_8YAzAt5MM_0abcvSjMBeUdd7lbJFh30Q&s"
    },
    {
        nome: "Aves de Rapina: Arlequina e Sua Emancipação Fantabulosa",
        genero: "Ação / Crime",
        imagem: "https://ingresso-a.akamaihd.net/img/cinema/cartaz/23041-cartaz.jpg"
    },
    {
        nome: "Jonah Hex - Caçador de Recompensas",
        genero: "Faroeste / Ação",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/8/81/Jonah_hex_poster_promocional.png"
    },
    {
        nome: "V de Vingança",
        genero: "Ação / Ficção Científica",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4RLnImhUke00cd1avq5me38SZ9uT0jQb6kw&s"
    },
    {
        nome: "Watchmen: O Filme",
        genero: "Ação / Ficção Científica",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/80b52745fa038ddfcd474da5cd01cd19fa179aaf57912913ca8b70634302a891.jpg"
    },
    {
        nome: "Coringa",
        genero: "Drama / Crime",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/6/63/Joker_%282019%29.jpg"
    },
    {
        nome: "Coringa: Delírio a Dois",
        genero: "Drama / Musical",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/e/e9/Joker_Folie_%C3%A0_Deux_poster.jpg"
    },
    {
        nome: "Besouro Azul",
        genero: "Ação / Super-heróis",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT93PsqrrTepcPfbkC-7uMPFUOOrr4Y2wporw&s"
    },
    {
        nome: "The Flash",
        genero: "Ação / Super-heróis",
        imagem: "https://image.tmdb.org/t/p/w500/wHa6KOJAoNTFLFtp7wguUJKSnju.jpg"
    },
    {
        nome: "Arrow",
        genero: "Ação / Super-heróis",
        imagem: "https://veja.abril.com.br/wp-content/uploads/2016/11/s3a-cartaz.jpg?quality=70&strip=all"
    },
    {
        nome: "Titans",
        genero: "Ação / Super-heróis",
        imagem: "https://legadodadc.com.br/wp-content/uploads/2022/10/poster-titans-legadodadc.webp"
    },
    {
        nome: "Pinguim",
        genero: "Crime / Drama",
        imagem: "https://acdn-us.mitiendanube.com/stores/004/687/740/products/pos-03813-fb857b59814a18488517268355796758-1024-1024.webp"
    },
    {
        nome: "Smallville: As Aventuras do Superboy",
        genero: "Drama / Super-heróis",
        imagem: "https://media.themoviedb.org/t/p/w500/pYEuYI4n8BQNtuHIqRlhWQ4O1Sj.jpg"
    },
    {
        nome: "Supergirl",
        genero: "Ação / Super-heróis",
        imagem: "https://image.tmdb.org/t/p/w500/vqBsgL9nd2v04ZvCqPzwtckDdFD.jpg"
    },
    {
        nome: "Superman & Lois",
        genero: "Drama / Super-heróis",
        imagem: "https://image.tmdb.org/t/p/original/qyCwyFztdccvu1Y62INkLFKp2Pp.jpg"
    },
    {
        nome: "Pacificador",
        genero: "Ação / Comédia",
        imagem: "https://image.tmdb.org/t/p/w500/hE3LRZAY84fG19a18pzpkZERjTE.jpg"
    },
    {
        nome: "Sandman",
        genero: "Fantasia / Drama",
        imagem: "https://image.tmdb.org/t/p/w500/q54qEgagGOYCq5D1903eBVMNkbo.jpg"
    },
    {
        nome: "Constantine",
        genero: "Fantasia / Sobrenatural",
        imagem: "https://m.media-amazon.com/images/M/MV5BYTUwNTYzOWEtNWE1OS00OWRlLTk1MjYtNjI5ZDc2OGVlMzIxXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Gotham",
        genero: "Crime / DC",
        imagem: "https://image.tmdb.org/t/p/w500/4XddcRDtnNjYmLRMYpbrhFxsbuq.jpg"
    },
    {
        nome: "Liga da Justiça: Ponto de Ignição",
        genero: "Animação / Super-heróis",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/5d02a79e196a86c1d7d4da7c01f3ceeb62e234cc27e369af2fd7db231441ac39.jpg"
    },
    {
        nome: "Liga da Justiça: Guerra",
        genero: "Animação / Super-heróis",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/1ee408360c20f71a1dfe977a49481d9ba010dcbfd69cf71a62d0235524b13dd8.jpg"
    },
    {
        nome: "Filho do Batman",
        genero: "Animação / Super-heróis",
        imagem: "https://br.web.img3.acsta.net/pictures/16/02/23/15/48/240798.jpg"
    },
    {
        nome: "Liga da Justiça: Trono de Atlântida",
        genero: "Animação / Super-heróis",
        imagem: "https://static.wikia.nocookie.net/dcanimatedmovieuniverse/images/1/18/Trono_de_Atlantis.jpg/revision/latest?cb=20200511011537&path-prefix=pt-br"
    },
    {
        nome: "Batman vs Robin",
        genero: "Animação / Super-heróis",
        imagem: "https://upload.wikimedia.org/wikipedia/en/0/00/Bat_vs_robin_cover.jpg"
    },
    {
        nome: "Batman: Sangue Ruim",
        genero: "Animação / Super-heróis",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/345532ed9e250237b2f4ab41c1845ad7784379a8500527c6983efc9ec97a325e.jpg"
    },
    {
        nome: "Liga da Justiça vs Jovens Titãs",
        genero: "Animação / Super-heróis",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/8/8a/Liga_vs_Titas.jpg/revision/latest?cb=20250320161536&path-prefix=pt-br"
    },
    {
        nome: "Liga da Justiça Sombria",
        genero: "Animação / Super-heróis",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/32c41954d4e8238a219fe0b27fd881377336896458d854d793ba6b12297657b8.jpg"
    },
    {
        nome: "Jovens Titãs: O Contrato de Judas",
        genero: "Animação / Super-heróis",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/3/3d/TT_Judas.jpg/revision/latest/scale-to-width-down/1200?cb=20250320165301&path-prefix=pt-br"
    },
    {
        nome: "Esquadrão Suicida: Acerto de Contas",
        genero: "Animação / Super-heróis",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/ef5ef2684f14f3dcea4006da3d5dee68420cba372e564c5da651587900d87d35.jpg"
    },
    {
        nome: "A Morte do Superman",
        genero: "Animação / Super-heróis",
        imagem: "https://m.media-amazon.com/images/M/MV5BOWJhNmYwYzgtYmUwYS00MzNhLTg2MzYtY2UxYzI2OGQyY2QyXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Constantine: Cidade dos Demônios",
        genero: "Animação / Sobrenatural",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/2/21/Constantine_Cidade_de_Demonios.jpg/revision/latest?cb=20250409025848&path-prefix=pt-br"
    },
    {
        nome: "Reino do Superman",
        genero: "Animação / Super-heróis",
        imagem: "https://m.media-amazon.com/images/M/MV5BNmQwNzI0NTktNDZhYi00ZTY3LThjNGQtOGY0ZDE1NzkyMmM1XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Batman: Silêncio",
        genero: "Animação / Super-heróis",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/c3b83ff12ec440bbc4d277ab14003361cc58e54cdbfe868c8afac4a5a77bcee2.jpg"
    },
    {
        nome: "Mulher-Maravilha: Linhagens de Sangue",
        genero: "Animação / Super-heróis",
        imagem: "https://m.media-amazon.com/images/M/MV5BN2E1ZTVhNGEtMDY3YS00MWNmLWIxYTctZjAyZTgzZjFmYjAwXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Liga da Justiça Sombria: Guerra de Apokolips",
        genero: "Animação / Super-heróis",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/ed19e68004fc6356945ec97d08715a00c6fb7259ee723986a6a3ba85d9294c0a.jpg"
    },
    {
        nome: "Superman: O Homem do Amanhã",
        genero: "Animação / Super-heróis",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/1a5d3606f3183b498a9142cec767420cbc6fa912ba67b4c2ba54424839b5a838.jpg"
    },
    {
        nome: "Sociedade da Justiça: Segunda Guerra Mundial",
        genero: "Animação / Super-heróis",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/a/a1/SdJ-2%C2%AAGM.jpg/revision/latest/scale-to-width-down/1200?cb=20250322045021&path-prefix=pt-br"
    },
    {
        nome: "Batman: O Longo Dia das Bruxas - Parte 1",
        genero: "Animação / Super-heróis",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAWh4w_Bs_ckffKunVVdu9ibpWqZFYqZ3nRg&s"
    },
    {
        nome: "Batman: O Longo Dia das Bruxas - Parte 2",
        genero: "Animação / Super-heróis",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/e/ed/Batman_O_Longo_Dia_das_Bruxas_Parte_Dois.jpg/revision/latest?cb=20250322155225&path-prefix=pt-br"
    },
    {
        nome: "Lanterna Verde: Cuidado com o Meu Poder",
        genero: "Animação / Super-heróis",
        imagem: "https://irs.www.warnerbros.com.br/keyart-jpeg/movies/media/browser/GreenLantern_BewareMyPower_V_DD_KA_TT_2000x3000_300dpi_BR%20(1).jpg"
    },
    {
        nome: "Legião dos Super-Heróis",
        genero: "Animação / Super-heróis",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/0fcd2e9c3e0923cfd49113af3566895cb52fb6d312fa2ed73559945f40b6a432.jpg"
    },
    {
        nome: "Liga da Justiça: Mundo Bélico",
        genero: "Animação / Super-heróis",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/81e6a46e4bffd90ef4842d01a350627b91e3da7dab4c33e037546752f1edec1e.jpg"
    },
    {
        nome: "Liga da Justiça: Crise nas Infinitas Terras - Parte Um",
        genero: "Animação / Super-heróis",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/6623b7b4ee5ad27a555d73434ddae7b18c0a69a12d3baf773a4c6458ec3fc870.jpg"
    },
    {
        nome: "Liga da Justiça: Crise nas Infinitas Terras - Parte Dois",
        genero: "Animação / Super-heróis",
        imagem: "https://m.media-amazon.com/images/M/MV5BOGQ5NDBjODAtYThjZS00M2YwLWE5MGItNzlkZWZkZjI5N2VkXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Liga da Justiça: Crise nas Infinitas Terras - Parte Três",
        genero: "Animação / Super-heróis",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/959c9043e4abfd80e3a6c7220a2e4cdd8a9f34add1a451d8abc480341dd67ce6.jpg"
    },
    {
        nome: "Batman Contra o Capuz Vermelho",
        genero: "Animação / Super-heróis",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/eb24223e119f0d466472bf7a9af7ecc9eea97a98980a3ff62d1a0900219b670b.jpg"
    },
    {
        nome: "Batman: A Piada Mortal",
        genero: "Animação / Super-heróis",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/2783c0d2b45423502bf5e07524fd317d1a19c47a7133d104460371646b686945.jpg"
    },
    {
        nome: "Superman e Shazam!: O Retorno de Adão Negro",
        genero: "Animação / Super-heróis",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/c11cabcb5f20beb2823da6db24bbf21b978a6808c13b3f1e0102aad192a6ed98.jpg"
    },
    {
        nome: "Injustice",
        genero: "Animação / Super-heróis",
        imagem: "https://br.web.img2.acsta.net/c_310_420/pictures/22/01/06/14/21/3972763.png"
    },
    {
        nome: "Jovens Titãs",
        genero: "Animação / Super-heróis",
        imagem: "https://m.media-amazon.com/images/M/MV5BOTg3NzY2MDQtMjUxNS00N2Q3LTkxODktMmU1NzdjZTNkMzQ0XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Jovens Titãs em Ação",
        genero: "Animação / Comédia",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/4/4f/JOVENSTIT%C3%83SEMA%C3%87%C3%83O.jpg/revision/latest?cb=20251002013234&path-prefix=pt-br"
    },
    {
        nome: "Justiça Jovem",
        genero: "Animação / Super-heróis",
        imagem: "https://media.themoviedb.org/t/p/w500/7ZLVqaz3bS7zRwuXTwZwxZSFs7y.jpg"
    },
    {
        nome: "Batman: A Série Animada",
        genero: "Animação / Super-heróis",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/e/e0/Batmanaserieanimada.png/revision/latest?cb=20250624170856&path-prefix=pt-br"
    },
    {
        nome: "As Novas Aventuras do Batman",
        genero: "Animação / Super-heróis",
        imagem: "https://m.media-amazon.com/images/M/MV5BZGY3M2UyMmQtMWM5Zi00Njg1LWIxOWUtYmE0Mjg3Zjg3NTdiXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Batman do Futuro",
        genero: "Animação / Ficção Científica",
        imagem: "https://m.media-amazon.com/images/M/MV5BMDExYjNiYTYtZDkwZC00NDcxLTk3YWYtMmIyN2ZlZGYyY2E0XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "O Batman (2004)",
        genero: "Animação / Super-heróis",
        imagem: "https://m.media-amazon.com/images/M/MV5BZGRkYTkyOGQtZDVlYy00ZjhjLTk5YjMtNzgxMWUxZTk1ZWZkXkEyXkFqcGc@._V1_QL75_UY281_CR12,0,190,281_.jpg"
    },
    {
        nome: "Batman: Bravos e Destemidos",
        genero: "Animação / Super-heróis",
        imagem: "https://m.media-amazon.com/images/M/MV5BM2FkYTQ2MzUtNWI1NC00MTM0LTgyNzYtMDM3NmE1OWYyNjRjXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "A Sombra do Batman",
        genero: "Animação / Super-heróis",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/d/d4/Beware_The_Batman.webp/revision/latest?cb=20241217044457&path-prefix=pt-br"
    },
    {
        nome: "Batwheels",
        genero: "Animação / Infantil",
        imagem: "https://upload.wikimedia.org/wikipedia/en/8/8e/Batwheels_Poster.jpg"
    },
    {
        nome: "Batman: Cruzado Encapuzado",
        genero: "Animação / Super-heróis",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/1/13/Batmancruzadoencapuzado.png/revision/latest/scale-to-width-down/1200?cb=20250624185632&path-prefix=pt-br"
    },
    {
        nome: "Bat-Família",
        genero: "Animação / Super-heróis",
        imagem: "https://m.media-amazon.com/images/M/MV5BZDNiYjVkZGUtNmRlYi00NTM5LThiMjYtZWRmMDYxMzIwMGUxXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Arlequina",
        genero: "Animação / Comédia",
        imagem: "https://m.media-amazon.com/images/M/MV5BYWQyMjQzOGMtY2Y0Yy00NjJkLWE3YjItOGEwODE1MWRlMjVmXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Liga da Justiça",
        genero: "Animação / Super-heróis",
        imagem: "https://m.media-amazon.com/images/M/MV5BNGY0MmU0YWUtZmNjZC00NjUyLTliMjktNDA2ZjIzZWEwNmZiXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Liga da Justiça: Sem Limites",
        genero: "Animação / Super-heróis",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/d/d0/JLU.jpg/revision/latest?cb=20220605152010&path-prefix=pt-br"
    },
    {
        nome: "Minhas Aventuras com o Superman",
        genero: "Animação / Super-heróis",
        imagem: "https://d14d9vp3wdof84.cloudfront.net/image/589816272436/image_2fv95bug0d2rf1308qm9egen04/-S897-FWEBP"
    },
    {
        nome: "Super Choque",
        genero: "Animação / Super-heróis",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/0/0e/Static.shock.jpg/revision/latest?cb=20230220012931&path-prefix=pt-br"
    },
    {
        nome: "Lanterna Verde: A Série Animada",
        genero: "Animação / Super-heróis",
        imagem: "https://m.media-amazon.com/images/M/MV5BMGI0N2U2OGQtZWE5NS00ZmIwLTg5YjAtMTI1ZTAzM2I4ZmJlXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "DC Super Hero Girls",
        genero: "Animação / Super-heróis",
        imagem: "https://mediaproxy.tvtropes.org/width/1200/https://static.tvtropes.org/pmwiki/pub/images/dc_super_hero_girls.jpg"
    },
    {
        nome: "A Legião de Super-Heróis",
        genero: "Animação / Super-heróis",
        imagem: "https://m.media-amazon.com/images/M/MV5BM2UyODExMTctYmQzZS00OTU1LWJiMmUtMjhjOWI4ODk0MDgwXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Homem de Ferro",
        genero: "Ação / Super-heróis",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/0/00/Iron_Man_poster.jpg"
    },
    {
        nome: "O Incrível Hulk",
        genero: "Ação / Super-heróis",
        imagem: "https://br.web.img3.acsta.net/pictures/210/485/21048566_20131010182211313.jpg"
    },
    {
        nome: "Homem de Ferro 2",
        genero: "Ação / Super-heróis",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/9/9a/Homem_de_Ferro_2_-_Poster.jpg"
    },
    {
        nome: "Thor",
        genero: "Ação / Fantasia",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/9/9f/Thor_Poster.jpg"
    },
    {
        nome: "Capitão América: O Primeiro Vingador",
        genero: "Ação / Super-heróis",
        imagem: "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/d/d2/Poster_de_Cap-_OPV.jpg/revision/latest?cb=20200704204047&path-prefix=pt-br"
    },
    {
        nome: "Os Vingadores",
        genero: "Ação / Super-heróis",
        imagem: "https://ingresso-a.akamaihd.net/img/cinema/cartaz/21231-cartaz.jpg"
    },
    {
        nome: "Homem de Ferro 3",
        genero: "Ação / Super-heróis",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/1/19/Iron_Man_3_poster.jpg"
    },
    {
        nome: "Thor: O Mundo Sombrio",
        genero: "Ação / Fantasia",
        imagem: "https://vejasp.abril.com.br/wp-content/uploads/2016/12/21003751_20130506190027608.jpeg?quality=70&strip=info&w=429&w=636"
    },
    {
        nome: "Capitão América: O Soldado Invernal",
        genero: "Ação / Super-heróis",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/e/e8/Captain_America_The_Winter_Soldier.jpg"
    },
    {
        nome: "Guardiões da Galáxia",
        genero: "Ação / Ficção Científica",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/b/b2/Guardiansgalaxyposter.jpg"
    },
    {
        nome: "Vingadores: Era de Ultron",
        genero: "Ação / Super-heróis",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/c/c9/Avengers_-_Age_of_Ultron.jpg"
    },
    {
        nome: "Homem-Formiga",
        genero: "Ação / Ficção Científica",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/9/90/Ant_Man-Poster.jpg"
    },
    {
        nome: "Capitão América: Guerra Civil",
        genero: "Ação / Super-heróis",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/5/53/Captain_America_Civil_War_poster.jpg"
    },
    {
        nome: "Doutor Estranho",
        genero: "Fantasia / Super-heróis",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/c/c7/Doctor_Strange_poster.jpg"
    },
    {
        nome: "Guardiões da Galáxia Vol. 2",
        genero: "Ação / Ficção Científica",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/6eec17ce444febe247e4b573d3a8ff8646f159e22806f1c1ac21c70ae99377a0.jpg"
    },
    {
        nome: "Homem-Aranha: De Volta ao Lar",
        genero: "Ação / Super-heróis",
        imagem: "https://br.web.img3.acsta.net/pictures/17/05/29/23/31/530814.jpg"
    },
    {
        nome: "Thor: Ragnarok",
        genero: "Ação / Fantasia",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/7/7d/Thor_Ragnarok_poster.jpg"
    },
    {
        nome: "Pantera Negra",
        genero: "Ação / Super-heróis",
        imagem: "https://lumiere-a.akamaihd.net/v1/images/unnamed_13_75a3ebb1.jpeg?region=0%2C0%2C356%2C512"
    },
    {
        nome: "Vingadores: Guerra Infinita",
        genero: "Ação / Super-heróis",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYqH65tdT9aIXfkKT2Qhme_-aTUafxcyJjdg&s"
    },
    {
        nome: "Homem-Formiga e a Vespa",
        genero: "Ação / Ficção Científica",
        imagem: "https://static.wikia.nocookie.net/universocinematograficomarvel/images/c/cb/Homem-Formiga_e_a_Vespa_Poster.jpg/revision/latest?cb=20181222144129&path-prefix=pt"
    },
    {
        nome: "Capitã Marvel",
        genero: "Ação / Super-heróis",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/thumb/5/59/Captain_Marvel_%282018%29.jpg/250px-Captain_Marvel_%282018%29.jpg"
    },
    {
        nome: "Vingadores: Ultimato",
        genero: "Ação / Super-heróis",
        imagem: "https://br.web.img3.acsta.net/pictures/19/04/26/17/30/2428965.jpg"
    },
    {
        nome: "Homem-Aranha: Longe de Casa",
        genero: "Ação / Super-heróis",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/76ba0a0d7ba360495b0c6ee15addbb9f468bad35d639796814027f4174d46534.jpg"
    },
    {
        nome: "Viúva Negra",
        genero: "Ação / Espionagem",
        imagem: "https://br.web.img2.acsta.net/pictures/20/03/09/15/51/4538015.jpg"
    },
    {
        nome: "Shang-Chi e a Lenda dos Dez Anéis",
        genero: "Ação / Fantasia",
        imagem: "https://m.media-amazon.com/images/M/MV5BNDQ5MTExZWItZjIxNC00ZGFkLWI5NzEtMGQyYjJiZDQ0ZjRlXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Eternos",
        genero: "Ação / Ficção Científica",
        imagem: "https://lumiere-a.akamaihd.net/v1/images/eternals_ka_mi_bra_9d31ede0.png"
    },
    {
        nome: "Homem-Aranha: Sem Volta para Casa",
        genero: "Ação / Super-heróis",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/0/00/Spider-Man_No_Way_Home_poster.jpg"
    },
    {
        nome: "Doutor Estranho no Multiverso da Loucura",
        genero: "Fantasia / Super-heróis",
        imagem: "https://br.web.img3.acsta.net/pictures/22/02/14/18/29/1382589.png"
    },
    {
        nome: "Thor: Amor e Trovão",
        genero: "Ação / Fantasia",
        imagem: "https://lumiere-a.akamaihd.net/v1/images/56015l10_bigsal_brazil_intpayoff_4x5_d4019af6.jpeg"
    },
    {
        nome: "Pantera Negra: Wakanda Forever",
        genero: "Ação / Super-heróis",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/3/3b/Black_Panther_Wakanda_Forever_poster.jpg"
    },
    {
        nome: "Homem-Formiga e a Vespa: Quantunmania",
        genero: "Ação / Ficção Científica",
        imagem: "https://cdn.ome.lt/images/movie/640146/poster/pt.webp"
    },
    {
        nome: "Guardiões da Galáxia Vol. 3",
        genero: "Ação / Ficção Científica",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/d/d8/Guardi%C3%B5es_da_Gal%C3%A1xia_Vol._3.png/revision/latest?cb=20231203053959&path-prefix=pt-br"
    },
    {
        nome: "As Marvels",
        genero: "Ação / Super-heróis",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSN3STaNB-PuqQdennjGrepM3RAG_lndHZ0bw&s"
    },
    {
        nome: "Capitão América: Admirável Mundo Novo",
        genero: "Ação / Super-heróis",
        imagem: "https://cdn.ome.lt/images/movie/822119/poster/pt.webp"
    },
    {
        nome: "Thunderbolts*",
        genero: "Ação / Super-heróis",
        imagem: "https://m.media-amazon.com/images/I/81fFngtt8TL._AC_UF894,1000_QL80_.jpg"
    },
    {
        nome: "Quarteto Fantástico (2005)",
        genero: "Ação / Super-heróis",
        imagem: "https://br.web.img3.acsta.net/pictures/14/04/02/18/17/010475.jpg"
    },
    {
        nome: "Quarteto Fantástico e o Surfista Prateado",
        genero: "Ação / Super-heróis",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/fbef12e1dec4891acd1d5b23a4ff3938ac70f3e236c8adb89357ad21fa70623f.jpg"
    },
    {
        nome: "Quarteto Fantástico (2015)",
        genero: "Ação / Ficção Científica",
        imagem: "https://br.web.img3.acsta.net/pictures/15/07/21/21/04/518773.jpg"
    },
    {
        nome: "Quarteto Fantástico: Primeiros Passos",
        genero: "Ação / Super-heróis",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/b20ff56053e2b6c9c450b76434ee02c0d1e2e88565ea70838a386f83c3ccb31a.jpg"
    },
    {
        nome: "Deadpool",
        genero: "Ação / Comédia",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/3/3b/Deadpool_2016.jpg"
    },
    {
        nome: "Deadpool 2",
        genero: "Ação / Comédia",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/217fbc9c8fc937c0b022b0455a023d1da595a65edaf4dc44d33d12d465a97fc6.jpg"
    },
    {
        nome: "Deadpool & Wolverine",
        genero: "Ação / Comédia",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/dd6fb66997dd4cb5606b587bb255d2cd2cec20ecbd11852a8f6b07a1358d09a1.jpg"
    },
    {
        nome: "Venom",
        genero: "Ação / Ficção Científica",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/6598b2f0373883ce5b27abb1c43fb613af71c043e53199eb45d1723c6600956e.jpg"
    },
    {
        nome: "Venom: Tempo de Carnificina",
        genero: "Ação / Ficção Científica",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/thumb/f/fb/Venom_-_Let_there_be_carnage.jpg/250px-Venom_-_Let_there_be_carnage.jpg"
    },
    {
        nome: "Venom: A Última Rodada",
        genero: "Ação / Ficção Científica",
        imagem: "https://www.sonypictures.com.br/sites/brazil/files/2024-12/sony_banner_venom_1400x2100.jpg"
    },
    {
        nome: "Motoqueiro Fantasma",
        genero: "Ação / Sobrenatural",
        imagem: "https://br.web.img2.acsta.net/c_310_420/medias/nmedia/18/90/84/14/20115747.jpg"
    },
    {
        nome: "Motoqueiro Fantasma: Espírito de Vingança",
        genero: "Ação / Sobrenatural",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/0b628beda809e09bf0397586d1fe2406c5ab386c1f1a508f2dfa3487cc1beb7e.jpg"
    },
    {
        nome: "Morbius",
        genero: "Ação / Terror",
        imagem: "https://upload.wikimedia.org/wikipedia/en/2/2f/Morbius_%28film%29_poster.jpg"
    },
    {
        nome: "Madame Teia",
        genero: "Ação / Ficção Científica",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/ab2f109efd940a209351521c4fa294d29e8a1634240c33f517df1d31ba706060.jpg"
    },
    {
        nome: "Kraven, o Caçador",
        genero: "Ação / Aventura",
        imagem: "https://br.web.img3.acsta.net/c_310_420/img/e2/68/e268e9618b5e1a41f0aa982094d83e70.PNG"
    },
    {
        nome: "Blade: O Caçador de Vampiros",
        genero: "Ação / Terror",
        imagem: "https://m.media-amazon.com/images/M/MV5BNzAzMmY3OWMtNDgyMS00Y2U4LTlmM2UtY2YwMmM0MDI5ODJmXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Blade 2",
        genero: "Ação / Terror",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/2/20/Blade_II.jpg"
    },
    {
        nome: "Blade Trinity",
        genero: "Ação / Terror",
        imagem: "https://preview.redd.it/what-is-everyone-opinion-on-blade-trinity-v0-3iutahqft9ne1.jpeg?auto=webp&s=868472abd94eb9f4b533f324a4aad97149cb569c"
    },
    {
        nome: "Homem-Aranha",
        genero: "Ação / Super-heróis",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/1/14/Spide-Man_Poster.jpg"
    },
    {
        nome: "Homem-Aranha 2",
        genero: "Ação / Super-heróis",
        imagem: "https://play-lh.googleusercontent.com/-zCgtlS4QQBIKSaW0cHQpyRVODKV5py1SA1KVP7jjGrDpfYxzAivdIgtzpSn-wJLGw4Fhg"
    },
    {
        nome: "Homem-Aranha 3",
        genero: "Ação / Super-heróis",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/3/37/Spider-Man_3.jpg"
    },
    {
        nome: "O Espetacular Homem-Aranha",
        genero: "Ação / Super-heróis",
        imagem: "https://www.papodecinema.com.br/wp-content/uploads/2012/07/20181114-oespetacularhomemaranha.webp"
    },
    {
        nome: "O Espetacular Homem-Aranha 2: A Ameaça de Electro",
        genero: "Ação / Super-heróis",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/4/43/OEspetacularHomemAranha2.jpg/revision/latest?cb=20240613031548&path-prefix=pt-br"
    },
    {
        nome: "Homem-Aranha no Aranhaverso",
        genero: "Animação / Super-heróis",
        imagem: "https://m.media-amazon.com/images/M/MV5BNDM0MjkxODUtNjQwYy00Y2I1LWE0YTQtMzM2ZWQxOTAwNTQ2XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Homem-Aranha: Através do Aranhaverso",
        genero: "Animação / Super-heróis",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR93ZexPYoBGMR_GgeRKgHjdcJ9Fe6pwRSd_w&s"
    },
    {
        nome: "Elektra",
        genero: "Ação / Super-heróis",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/thumb/3/31/Elektra_2005.jpg/250px-Elektra_2005.jpg"
    },
    {
        nome: "O Justiceiro (2004)",
        genero: "Ação / Crime",
        imagem: "https://m.media-amazon.com/images/M/MV5BNjE3ZDM3M2YtZGFiOS00ZDZjLWI1NjAtMmNiNDQ4MjQzMTJiXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "O Justiceiro: Em Zona de Guerra",
        genero: "Ação / Crime",
        imagem: "https://m.media-amazon.com/images/M/MV5BYzkxYzM4NjktMWY4Ny00ZjY2LTlkYTctMzEyZDVlYTk1OGUwXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "X-Men: O Filme",
        genero: "Ação / Super-heróis",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/0/06/X-Men_Filme.jpg"
    },
    {
        nome: "X-Men 2",
        genero: "Ação / Super-heróis",
        imagem: "https://m.media-amazon.com/images/M/MV5BN2UyOTllMjctOWI3Zi00NDE0LWI2N2EtNTllMzRhNGU5MDEyXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "X-Men 3: O Confronto Final",
        genero: "Ação / Super-heróis",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/c/c3/X-Men_O_Confronto_Final.jpg/revision/latest?cb=20241115053212&path-prefix=pt-br"
    },
    {
        nome: "X-Men Origens: Wolverine",
        genero: "Ação / Super-heróis",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/e/ec/X-Men_Origins_Wolverine.jpg"
    },
    {
        nome: "X-Men: Primeira Classe",
        genero: "Ação / Super-heróis",
        imagem: "https://br.web.img2.acsta.net/medias/nmedia/18/87/32/91/20028702.jpg"
    },
    {
        nome: "Wolverine Imortal",
        genero: "Ação / Super-heróis",
        imagem: "https://br.web.img2.acsta.net/pictures/210/087/21008713_20130527200305676.jpg"
    },
    {
        nome: "X-Men: Dias de um Futuro Esquecido",
        genero: "Ação / Super-heróis",
        imagem: "https://br.web.img2.acsta.net/pictures/14/05/08/22/33/194334.jpg"
    },
    {
        nome: "X-Men: Apocalipse",
        genero: "Ação / Super-heróis",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/cce2251b94ef5170b826eff57cf330d2bee77c9ba97a89815c7572f16702abdc.jpg"
    },
    {
        nome: "Logan",
        genero: "Ação / Drama",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/bc27e06c07859809238fb0d25f88a2b2021faeb4eb9c9443a590a7aa7c2345b1.jpg"
    },
    {
        nome: "X-Men: Fênix Negra",
        genero: "Ação / Super-heróis",
        imagem: "https://play-lh.googleusercontent.com/FCA6PaJTLo5CP8HRdCU_QY84sn_C23KmEmLPpXl9JX7gwHIHgGvs1CjyFFXE6hJ-EwkyFA"
    },
    {
        nome: "Os Novos Mutantes",
        genero: "Terror / Super-heróis",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/7b668a4c93c11e093fad2d0489aa828d4049cb491f7e48c2f31c45bb73acf1ad.jpg"
    },
    {
        nome: "Os Vingadores: Os Super-Heróis Mais Poderosos da Terra",
        genero: "Animação / Super-heróis",
        imagem: "https://m.media-amazon.com/images/M/MV5BZDk1NjVjMGQtNDgxZC00MmFlLThkNTUtYTI4ZjQ2NzEwMTVmXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Cavaleiro da Lua",
        genero: "Ação / Marvel",
        imagem: "https://www.europanet.com.br/superposter/images/vejapordentro/107017/107017.jpg"
    },
    {
        nome: "Loki",
        genero: "Ação / Marvel",
        imagem: "https://image.tmdb.org/t/p/w500/voHUmluYmKyleFkTu3lOXQG702u.jpg"
    },
    {
        nome: "What If...?",
        genero: "Animação / Marvel",
        imagem: "https://image.tmdb.org/t/p/w500/lztz5XBMG1x6Y5ubz7CxfPFsAcW.jpg"
    },
    {
        nome: "Demolidor",
        genero: "Ação / Super-heróis",
        imagem: "https://image.tmdb.org/t/p/w500/QWbPaDxiB6LW2LjASknzYBvjMj.jpg"
    },
    {
        nome: "Demolidor: Renascido",
        genero: "Ação / Super-heróis",
        imagem: "https://www.papodecinema.com.br/wp-content/uploads/2025/03/20250310-demolidor-renascido-papo-de-cinema-cartaz-teaser.webp"
    },
    {
        nome: "O Justiceiro",
        genero: "Ação / Crime",
        imagem: "https://cinepop.com.br/wp-content/uploads/2019/01/o-justiceiro-season-2-poster.jpg"
    },
    {
        nome: "Jessica Jones",
        genero: "Drama / Super-heróis",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/f/f0/Jessica_Jones_season_2_poster.jpg"
    },
    {
        nome: "Agentes da S.H.I.E.L.D.",
        genero: "Ação / Ficção Científica",
        imagem: "https://image.tmdb.org/t/p/w500/cXiETfFK1BTLest5fhTLfDLRdL6.jpg"
    },
    {
        nome: "WandaVision",
        genero: "Drama / Marvel",
        imagem: "https://image.tmdb.org/t/p/w500/frobUz2X5Pc8OiVZU8Oo5K3NKMM.jpg"
    },
    {
        nome: "Falcão e o Soldado Invernal",
        genero: "Ação / Marvel",
        imagem: "https://image.tmdb.org/t/p/w500/6kbAMLteGO8yyewYau6bJ683sw7.jpg"
    },
    {
        nome: "Gavião Arqueiro",
        genero: "Ação / Marvel",
        imagem: "https://pbs.twimg.com/media/FCeS5DCX0AgFb50?format=jpg&name=4096x4096"
    },
    {
        nome: "Ms. Marvel",
        genero: "Ação / Marvel",
        imagem: "https://cinemaepixels.com.br/wp-content/uploads/2022/06/ms-marvel-cartaz-1.jpg"
    },
    {
        nome: "Mulher-Hulk: Defensora de Heróis",
        genero: "Comédia / Marvel",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6gJM-V0mlf_fFg_to7AxomCFQDQ3VDLkT7Q&s"
    },
    {
        nome: "Invasão Secreta",
        genero: "Ação / Marvel",
        imagem: "https://m.media-amazon.com/images/M/MV5BMTg5ZGJiYzQtZGQ1MS00MzVhLWIyMGEtMjdkN2Y3ODA3Zjc0XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Coração de Ferro",
        genero: "Ação / Marvel",
        imagem: "https://www.chippu.com.br/_next/image?url=https%3A%2F%2Fd2d7ho1ae66ldi.cloudfront.net%2FArquivoTitulos%2F769fbec9-5119-11f0-aa7d-b1a1e9a25cc3%2F600_coracao%2Bde%2Bferro.png&w=3840&q=75"
    },
    {
        nome: "Marvel Zombies",
        genero: "Animação / Marvel",
        imagem: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiWK4F1A45mPM96hXzPlg8Lk2O9NuqmZ-pp9kkIZWwyrxLCbetgJGPXIOHSu45gmpYAu2vASOQDWyQIzeSwwcwHFZbRh8hhHeUrnQ6BIcFWdkBnSymYdusu-S1nObRSxZbm8R67VoEuRvAge0KUWi6VuD6lWrbHLYmdGVTUPsVR27wEsxJW_Sc_vr-SxUa8/s16000-rw/mrvlzmbs01.jpg"
    },
    {
        nome: "Spider-Noir",
        genero: "Ação / Marvel",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSB7IMLEKHKYHCEAaIBpkAgwzGabO_lfAYa6Q&s"
    },
    {
        nome: "Punho de Ferro",
        genero: "Ação / Marvel",
        imagem: "https://m.media-amazon.com/images/M/MV5BMjI5Mjg1NDcyOV5BMl5BanBnXkFtZTgwMjAxOTQ5MTI@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Homem-Aranha",
        genero: "Animação / Super-heróis",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/a/ab/Homemaranha1.jpg/revision/latest?cb=20220406031013&path-prefix=pt-br"
    },
    {
        nome: "O Espetacular Homem-Aranha",
        genero: "Animação / Super-heróis",
        imagem: "https://br.web.img3.acsta.net/pictures/17/07/04/22/38/299684.jpg"
    },
    {
        nome: "X-Men: A Série Animada",
        genero: "Animação / Super-heróis",
        imagem: "https://m.media-amazon.com/images/M/MV5BYWYwZDVkNWItYzdmMy00NjU4LWIxNDMtZDIwMTc1MTEzNzE4XkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "X-Men: Evolution",
        genero: "Animação / Super-heróis",
        imagem: "https://m.media-amazon.com/images/M/MV5BZmQyMDU4OTMtZmZiNy00OTY1LTliMjUtMTcyZTI0ODA3MGZlXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "X-Men '97",
        genero: "Animação / Marvel",
        imagem: "https://www.europanet.com.br/image_gen/resizeimg.php?cod_produto=4500806"
    },
    {
        nome: "Star Wars: Uma Nova Esperança",
        genero: "Ficção Científica / Aventura",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/eedb006621d6294b51bfa6740aeaf89bfc15d6c627bd2953c8ea7a95c81a05c9.jpg"
    },
    {
        nome: "Star Wars: O Império Contra-Ataca",
        genero: "Ficção Científica / Aventura",
        imagem: "https://m.media-amazon.com/images/M/MV5BY2ViMjFhMDMtNTA4Yi00NGJjLTk0ZTktNGVkZjJjMGY4ZTFkXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Star Wars: O Retorno de Jedi",
        genero: "Ficção Científica / Aventura",
        imagem: "https://play-lh.googleusercontent.com/JaZ9mbA1vMh8MsuB_Hp-jPxIrpSdeIcBo-1CciTEKwYGTGbTv5kRE0RiWwIRaICYipuS"
    },
    {
        nome: "Star Wars: A Ameaça Fantasma",
        genero: "Ficção Científica / Aventura",
        imagem: "https://play-lh.googleusercontent.com/Ad9lF_o5VNAP-RICg2SH6OPt_7i_w6LmRGz8DCVvCpV3pCro19_qPKJ5KxkzkYWOHM-FRQ"
    },
    {
        nome: "Star Wars: A Vingança dos Sith",
        genero: "Ficção Científica / Aventura",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSonAgiMpHMKeWA4PrWWi5PmaWreWQJFAcgcg&s"
    },
    {
        nome: "Rogue One: Uma História Star Wars",
        genero: "Ficção Científica / Guerra",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/de8d973c852ee02f7a849df5899e7cc23d5e9960cc4deea164c6c607ae24e70e.jpg"
    },
    {
        nome: "Solo: Uma História Star Wars",
        genero: "Ficção Científica / Aventura",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0GwIPgEv_6bG__MQsbIG_9pv9UW2t4-Bdsg&s"
    },
    {
        nome: "Star Wars: O Despertar da Força",
        genero: "Ficção Científica / Aventura",
        imagem: "https://cinema-em-cena.nyc3.cdn.digitaloceanspaces.com/reviews/1456/lqMDbo4rXnakFgc4C6LzPv6pG7F.jpg"
    },
    {
        nome: "Star Wars: Os Últimos Jedi",
        genero: "Ficção Científica / Aventura",
        imagem: "https://m.media-amazon.com/images/M/MV5BMjQ1YTFhZmItZDc4ZS00NmQwLWI4NjgtOWI5ZjIwMmVjYTE1XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Star Wars: A Ascensão Skywalker",
        genero: "Ficção Científica / Aventura",
        imagem: "https://cinema-em-cena.nyc3.cdn.digitaloceanspaces.com/reviews/1741/uLlrDUtFG2tKtDcJN6kBznlqqsp.jpg"
    },
    {
        nome: "Star Wars: O Mandaloriano e Grogu",
        genero: "Ficção Científica / Aventura",
        imagem: "https://br.web.img3.acsta.net/c_310_420/img/d8/5e/d85ec1a22c86cb1423165aff0dd0c9f8.jpg"
    },
    {
        nome: "O Mandaloriano",
        genero: "Sci-Fi / Aventura",
        imagem: "https://image.tmdb.org/t/p/w500/sWgBv7LV2PRoQgkxwlibdGXKz1S.jpg"
    },
    {
        nome: "Andor",
        genero: "Sci-Fi / Drama",
        imagem: "https://image.tmdb.org/t/p/w500/59SVNwLfoMnZPPB6ukW6dlPxAdI.jpg"
    },
    {
        nome: "Ahsoka",
        genero: "Sci-Fi / Aventura",
        imagem: "https://br.web.img3.acsta.net/pictures/23/04/10/15/09/2414762.jpg"
    },
    {
        nome: "Obi-Wan Kenobi",
        genero: "Sci-Fi / Aventura",
        imagem: "https://image.tmdb.org/t/p/w500/qJRB789ceLryrLvOKrZqLKr2CGf.jpg"
    },
    {
        nome: "O Livro de Boba Fett",
        genero: "Sci-Fi / Aventura",
        imagem: "https://image.tmdb.org/t/p/w500/gNbdjDi1HamTCrfvM9JeA94bNi2.jpg"
    },
    {
        nome: "A Acólita",
        genero: "Sci-Fi / Mistério",
        imagem: "https://www.centralcomics.com/wp-content/uploads/2024/03/star-wars-a-acolita-poster-pt.jpg"
    },
    {
        nome: "Star Wars: Droids",
        genero: "Animação / Ficção Científica",
        imagem: "https://m.media-amazon.com/images/M/MV5BNmI5ZWM5NWYtMGY2YS00MDA5LWFhYTItNmZhN2E4NzFkNGFlXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Star Wars: Ewoks",
        genero: "Animação / Aventura",
        imagem: "https://m.media-amazon.com/images/M/MV5BYTU5NmVmYTMtMWJkZC00Y2RjLWIyNDgtNTg5MTBkZGJjNWE3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Star Wars: A Guerra dos Clones",
        genero: "Animação / Ficção Científica",
        imagem: "https://lumiere-a.akamaihd.net/v1/images/au_starwars_theclonewars_series_movie_poster_85d3c7ad.jpeg"
    },
    {
        nome: "Star Wars Rebels",
        genero: "Animação / Ficção Científica",
        imagem: "https://m.media-amazon.com/images/M/MV5BZDc5YjgxNWUtYTE2Ni00NTI3LTkzZDctYzNjN2QxMzNiZmM2XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Star Wars: A Resistência",
        genero: "Animação / Ficção Científica",
        imagem: "https://br.web.img3.acsta.net/pictures/18/08/29/09/57/0155647.jpg"
    },
    {
        nome: "Star Wars: The Bad Batch",
        genero: "Animação / Ficção Científica",
        imagem: "https://m.media-amazon.com/images/M/MV5BNDI3M2JmMWUtNGYzYS00ZDk4LTljZGEtMWY3NDM0ODIyNjg2XkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Star Wars: Visions",
        genero: "Anime / Ficção Científica",
        imagem: "https://http2.mlstatic.com/D_NQ_NP_886063-MLB92716878793_092025-O.webp"
    },
    {
        nome: "Star Wars: Contos dos Jedi",
        genero: "Animação / Ficção Científica",
        imagem: "https://br.web.img3.acsta.net/pictures/22/10/05/18/07/0612475.jpg"
    },
    {
        nome: "Star Wars: Aventuras dos Jovens Jedi",
        genero: "Animação / Infantil",
        imagem: "https://m.media-amazon.com/images/M/MV5BZGQ0MWQyNDMtNWFiZi00NzJjLTg1NzgtNzI0YzcyZmZhNTdiXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Star Wars: Histórias do Império",
        genero: "Animação / Ficção Científica",
        imagem: "https://m.media-amazon.com/images/M/MV5BN2I1YTk3MDktYTAxMi00Y2U0LTlhNGMtMzM1NzA3MTAwN2ViXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Star Wars: Histórias do Submundo",
        genero: "Animação / Ficção Científica",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsNxbwHQsWuU9Mmw7HHrykqNR2469U5bPe2Q&s"
    },
    {
        nome: "Star Trek: O Filme",
        genero: "Ficção Científica",
        imagem: "https://cdnhuawei.lojavirtuolpro.com/criativostore/produto/multifotos/hd/20250321144102_9931990069_DZ.webp"
    },
    {
        nome: "Star Trek II: A Ira de Khan",
        genero: "Ficção Científica",
        imagem: "https://images.justwatch.com/poster/17651857/s166/jornada-nas-estrelas-02-a-ira-de-khan.jpg"
    },
    {
        nome: "Star Trek III: À Procura de Spock",
        genero: "Ficção Científica",
        imagem: "https://www.cafecomfilme.com.br/media/k2/items/cache/681ce4883e44e134adfdaa9762e2ced0_XL.jpg?t=20160704_173942"
    },
    {
        nome: "Star Trek IV: A Volta para Casa",
        genero: "Ficção Científica",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/e1047f15697b01172017922334a25cf1ff74ca73778a28660fd1ac5d4126be5a.jpg"
    },
    {
        nome: "Star Trek V: A Última Fronteira",
        genero: "Ficção Científica",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/thumb/2/2d/Star_Trek_V_Final_Frontier.png/330px-Star_Trek_V_Final_Frontier.png"
    },
    {
        nome: "Star Trek VI: A Terra Desconhecida",
        genero: "Ficção Científica",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/2ca509ad2c1b409d0f33adba316d02529a60107853f2e40fcc0c4813255389c2.jpg"
    },
    {
        nome: "Star Trek: Generations",
        genero: "Ficção Científica",
        imagem: "https://images.prismic.io/star-trek-untold/3bd1e02e-a547-473f-ade8-27876878d1fb_StarTrek_Generations_KeyArt_2023_full.png?auto=compress,format"
    },
    {
        nome: "Star Trek: Primeiro Contato",
        genero: "Ficção Científica",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqE1kSUyzaVL0-FCRHKiXGB8hgFOTqp0w4gA&s"
    },
    {
        nome: "Star Trek: Insurreição",
        genero: "Ficção Científica",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/thumb/8/86/Star_Trek_Insurrection.jpg/250px-Star_Trek_Insurrection.jpg"
    },
    {
        nome: "Star Trek: Nêmesis",
        genero: "Ficção Científica",
        imagem: "https://images.justwatch.com/poster/35406803/s718/jornada-nas-estrelas-nemesis.jpg"
    },
    {
        nome: "Star Trek (2009)",
        genero: "Ficção Científica",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/e/e9/StarTrek2009.jpg/revision/latest/scale-to-width-down/1200?cb=20241210021604&path-prefix=pt-br"
    },
    {
        nome: "Star Trek: Além da Escuridão",
        genero: "Ficção Científica",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/067a5863f1b7eb9152faf4c99dee9208c3b8a9eae6a573201025fbaf8471de8b.jpg"
    },
    {
        nome: "Star Trek: Beyond",
        genero: "Ficção Científica",
        imagem: "https://play-lh.googleusercontent.com/sFTe84khLLARr50L_0HC3i0HZyIxxf_LwChu0FnzTffh4rDAKal4Dk65gPfszyToDgco=w240-h480-rw"
    },
    {
        nome: "Star Trek: A Série Original",
        genero: "Ficção Científica / Aventura",
        imagem: "https://i.pinimg.com/564x/bb/f2/fd/bbf2fdba46efbf05d44e91433cdb39e9.jpg"
    },
    {
        nome: "Star Trek: A Série Animada",
        genero: "Animação / Ficção Científica",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/3/38/Startrekanimated.png/revision/latest?cb=20250624180856&path-prefix=pt-br"
    },
    {
        nome: "Star Trek: A Nova Geração",
        genero: "Ficção Científica / Aventura",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/b/b5/Star_Trek_-_A_Nova_Gera%C3%A7%C3%A3o.png/revision/latest?cb=20251110234315&path-prefix=pt-br"
    },
    {
        nome: "Star Trek: Deep Space Nine",
        genero: "Ficção Científica / Drama",
        imagem: "https://m.media-amazon.com/images/M/MV5BMzg3Mzg5ZmYtYTZhNy00NTQ4LWFiYjAtODYxODBlNDViMzYxXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Star Trek: Voyager",
        genero: "Ficção Científica / Aventura",
        imagem: "https://m.media-amazon.com/images/M/MV5BMmM2YjBjYzItYmFlOC00MDllLWJiOTQtNjY0MGY5NWI1MDFmXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Star Trek: Enterprise",
        genero: "Ficção Científica / Aventura",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/e/e4/Star_Trek_Enterprise.png/revision/latest?cb=20251201233732&path-prefix=pt-br"
    },
    {
        nome: "Star Trek: Discovery",
        genero: "Ficção Científica / Drama",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/e/e2/Star_Trek_Discovery_temporada_1_poster.jpg"
    },
    {
        nome: "Star Trek: Short Treks",
        genero: "Ficção Científica",
        imagem: "https://m.media-amazon.com/images/M/MV5BMDVjZTI3NTMtNzVlNy00OGUxLTg5NGQtYjJiNDU0YTU2MDcyXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Star Trek: Picard",
        genero: "Ficção Científica / Drama",
        imagem: "https://pbs.twimg.com/media/D_ISImoU4AE8HoK.jpg"
    },
    {
        nome: "Star Trek: Lower Decks",
        genero: "Animação / Ficção Científica",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/4/4c/Star_Trek_Lower_Decks_temporada_2_poster.png"
    },
    {
        nome: "Star Trek: Prodigy",
        genero: "Animação / Ficção Científica",
        imagem: "https://p2.trrsf.com/image/fget/cf/940/0/images.terra.com/2024/06/22/71683052-star-trek-prodigy-key-art.jpg"
    },
    {
        nome: "Star Trek: Strange New Worlds",
        genero: "Ficção Científica / Aventura",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/e/ed/Star_Trek_Strange_New_Worlds_p%C3%B4ster_temporada_2.png"
    },
    {
        nome: "Star Trek: Starfleet Academy",
        genero: "Ficção Científica",
        imagem: "https://preview.redd.it/opinion-giant-freakin-robot-the-starfleet-academy-promo-v0-nxcruu19wl5g1.jpg?width=1283&format=pjpg&auto=webp&s=55fa71849a69d09754a977b607dc7796a7c2f02f"
    },
    {
        nome: "La Casa de Papel",
        genero: "Crime / Suspense",
        imagem: "https://i.pinimg.com/736x/95/e7/5d/95e75d6ace1a0293fa57242d6b7b1db7.jpg"
    },
    {
        nome: "La Casa de Papel: Berlim",
        genero: "Crime / Drama",
        imagem: "https://br.web.img2.acsta.net/pictures/23/12/14/22/46/0353398.jpg"
    },
    {
        nome: "La Casa de Papel: Coreia",
        genero: "Crime / Suspense",
        imagem: "https://image.tmdb.org/t/p/original/kIjuNTP6qYKsw0uRKc7EoBqFYbU.jpg"
    },
    {
        nome: "Invencível",
        genero: "Animação / Ação",
        imagem: "https://image.tmdb.org/t/p/w500/yDWJYRAwMNKbIYT8ZB33qy84uzO.jpg"
    },
    {
        nome: "O Sangue de Zeus",
        genero: "Animação / Fantasia",
        imagem: "https://www.papodecinema.com.br/wp-content/uploads/2024/05/20240509-o-sangue-de-zeus-papo-de-cinema-cartaz-t02.webp"
    },
    {
        nome: "Arcane",
        genero: "Animação / Ação",
        imagem: "https://image.tmdb.org/t/p/w500/fqldf2t8ztc9aiwn3k6mlX3tvRT.jpg"
    },
    {
        nome: "Os Simpsons",
        genero: "Comédia",
        imagem: "https://image.tmdb.org/t/p/original/1jGPgDDcmg3Xgs3WO8sfYfbnFoA.jpg"
    },
    {
        nome: "Os Simpsons: O Filme",
        genero: "Animação / Comédia",
        imagem: "https://br.web.img2.acsta.net/medias/nmedia/18/92/12/47/20181896.jpg"
    },
    {
        nome: "Family Guy",
        genero: "Comédia",
        imagem: "https://i.pinimg.com/originals/f5/46/8e/f5468eaacb6027084fc423ac399a138d.jpg"
    },
    {
        nome: "Rick and Morty",
        genero: "Animação / Comédia",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/7/7d/Rickemorty.png/revision/latest?cb=20250627143413&path-prefix=pt-br"
    },
    {
        nome: "BoJack Horseman",
        genero: "Animação / Drama",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTU_tEQj7K5UNc03JzXd2lFxnOcdS6D7SP9fA&s"
    },
    {
        nome: "Love, Death & Robots",
        genero: "Animação / Ficção Científica",
        imagem: "https://image.tmdb.org/t/p/w500/asDqvkE66EegtKJJXIRhBJPxscr.jpg"
    },
    {
        nome: "Velma",
        genero: "Animação / Mistério",
        imagem: "https://cinepop.com.br/wp-content/uploads/2023/01/velma.jpg.webp"
    },
    {
        nome: "South Park",
        genero: "Animação / Comédia",
        imagem: "https://m.media-amazon.com/images/M/MV5BNTBlMzA3ZTUtODZjNi00NTM0LWExMjMtNjJhYzA3YTkwMWYwXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "South Park: Maior, Melhor e Sem Cortes",
        genero: "Animação / Comédia",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/8bb67887a545b45952f619a78090c1c07c59d74a294c0d0e2ab759a7908ef978.jpg"
    },
    {
        nome: "South Park: Pós-COVID",
        genero: "Animação / Comédia",
        imagem: "https://m.media-amazon.com/images/M/MV5BODRjYmI4ZjYtNzE5NC00N2EwLWFmNWYtM2E3MWVjNDZkZjE4XkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "South Park: Pós-COVID: A Volta da COVID",
        genero: "Animação / Comédia",
        imagem: "https://images.justwatch.com/poster/257561233/s718/south-park-pos-covid-o-retorno-da-covid.jpg"
    },
    {
        nome: "South Park: A Guerra dos Streaming",
        genero: "Animação / Comédia",
        imagem: "https://m.media-amazon.com/images/M/MV5BOTUzYmVmNDEtMTdkYy00MDdjLWE2OWUtZGZjY2FjM2I4MzFmXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "South Park: A Guerra dos Streaming Parte 2",
        genero: "Animação / Comédia",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXBvWd8xIPtmgwj1qqx7Ogz9g1uq-qTnWyWQ&s"
    },
    {
        nome: "Desencanto",
        genero: "Animação / Fantasia",
        imagem: "https://m.media-amazon.com/images/M/MV5BZTg5NmU2ODEtYzZkMy00MmIzLTk5OWUtNmViODljNDZkZDhiXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Futurama",
        genero: "Animação / Ficção Científica",
        imagem: "https://br.web.img2.acsta.net/pictures/23/06/28/14/00/0243959.jpg"
    },
    {
        nome: "Hazbin Hotel",
        genero: "Animação / Comédia",
        imagem: "https://m.media-amazon.com/images/M/MV5BOGMxYWIwMWYtZjY4OC00MzMwLWIyNDEtYWNiZTJlMzg3ODdiXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Helluva Boss",
        genero: "Animação / Comédia",
        imagem: "https://m.media-amazon.com/images/M/MV5BN2E1MGM3ZjEtYTQwMS00ZWUzLTk1NTctY2U4NzQzY2YwYWRmXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "American Dad!",
        genero: "Animação / Comédia",
        imagem: "https://m.media-amazon.com/images/M/MV5BZDI4ZWYwMGUtZGE1Yi00OTc5LWI3NDctMGY4ZWE4NzI4NWUwXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },    
    {
        nome: "The Good Doctor",
        genero: "Drama Médico",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxfWINlZs_s-yNG0EY7m3PNNl1DRuNoZZBPQ&s"
    },
    {
        nome: "Grey's Anatomy",
        genero: "Drama Médico",
        imagem: "https://p2.trrsf.com/image/fget/cf/940/0/images.terra.com/2017/08/30/150157jpg-r642951-fjpg-qx-xxyxx.jpg"
    },
    {
        nome: "Dr. House",
        genero: "Drama Médico",
        imagem: "https://image.tmdb.org/t/p/original/8yG2CZwRfZAkIGVLhy8aW1VXTJX.jpg"
    },
    {
        nome: "The Pitt",
        genero: "Drama Médico",
        imagem: "https://www.chippu.com.br/_next/image?url=https%3A%2F%2Fd2d7ho1ae66ldi.cloudfront.net%2FArquivoTitulos%2Fbc885655-f07d-11f0-aa7d-b1a1e9a25cc3%2F800_the%2Bpitt.png&w=3840&q=75"
    },
    {
        nome: "Alien: Earth",
        genero: "Ficção Científica / Terror",
        imagem: "https://m.media-amazon.com/images/M/MV5BOGIyNGRiNzgtOWQxZC00YzJmLThlZTYtYTMyMDk0YWZjMTk5XkEyXkFqcGc@._V1_QL75_UX190_CR0,0,190,281_.jpg"
    },
    {
        nome: "One Piece",
        genero: "Anime / Aventura",
        imagem: "https://i.pinimg.com/originals/8e/cf/0a/8ecf0a5eafdab9c40ff9bb843dbb387c.jpg"
    },
    {
        nome: "One Piece: A Série",
        genero: "Aventura / Fantasia",
        imagem: "https://br.web.img2.acsta.net/pictures/23/09/14/22/21/5601463.png"
    },
    {
        nome: "One Piece: O Filme",
        genero: "Anime / Aventura",
        imagem: "https://static.wikia.nocookie.net/onepiece/images/b/b4/One_Piece_O_Filme.png/revision/latest?cb=20190810180254&path-prefix=pt"
    },
    {
        nome: "One Piece: Aventura na Ilha Nejimaki",
        genero: "Anime / Aventura",
        imagem: "https://m.media-amazon.com/images/M/MV5BNDRjN2NmNDAtZDE3Mi00ZDJlLTkwODktMmNkMTBkYTRjMTY3XkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "One Piece: O Reino de Chopper na Ilha dos Estranhos Animais",
        genero: "Anime / Aventura",
        imagem: "https://m.media-amazon.com/images/M/MV5BMWM2NzE5NTMtNGMyZi00ODRiLTljOGUtZWEzOTE2ZWUxNzdlXkEyXkFqcGc@._V1_.jpgg"
    },
    {
        nome: "One Piece: Aventura Mortal",
        genero: "Anime / Aventura",
        imagem: "https://m.media-amazon.com/images/M/MV5BOGI3ZDRhMmUtZjdlYy00OTJlLTk5OTYtYmViNTU2ODhjNzQ5XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "One Piece: A Maldição da Espada Sagrada",
        genero: "Anime / Aventura",
        imagem: "https://m.media-amazon.com/images/M/MV5BNjkwYjdhNzktZWMyZS00MjBkLTg0NzgtZDRkNzQ2ODY5ZTUxXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "One Piece: Os Mechas do Castelo Karakuri",
        genero: "Anime / Aventura",
        imagem: "https://m.media-amazon.com/images/M/MV5BMmI3OWU1MjktMzc0YS00ZDdlLWFkZjktNjM1YTM1OGZiZDRkXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "One Piece: A Princesa do Deserto e os Piratas",
        genero: "Anime / Aventura",
        imagem: "https://images.justwatch.com/poster/305064193/s166/one-piece-a-princesa-do-deserto-e-os-piratas.jpg"
    },
    {
        nome: "One Piece: Flor de Inverno, Milagre da Cerejeira",
        genero: "Anime / Aventura",
        imagem: "https://m.media-amazon.com/images/M/MV5BYTY2YzBhMTktOTc3Yi00OGZiLWE1ZTQtNjM3NTJjOTFiYTRkXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "One Piece Filme: Strong World",
        genero: "Anime / Aventura",
        imagem: "https://static.wikia.nocookie.net/onepiece/images/f/fd/Movie_10_Poster.png/revision/latest/scale-to-width-down/1200?cb=20190810175907&path-prefix=pt"
    },
    {
        nome: "One Piece 3D: A Perseguição do Chapéu de Palha",
        genero: "Anime / Aventura",
        imagem: "https://m.media-amazon.com/images/M/MV5BNjUyZjJkNWMtMDU5YS00MGZiLWE2OTMtYjkzMjZlNGViZjkyXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "One Piece Filme: Z",
        genero: "Anime / Aventura",
        imagem: "https://br.web.img3.acsta.net/medias/nmedia/18/96/08/02/20444170.jpg"
    },
    {
        nome: "One Piece Filme: Gold",
        genero: "Anime / Aventura",
        imagem: "https://br.web.img2.acsta.net/pictures/16/09/09/15/54/101079.jpg"
    },
    {
        nome: "One Piece Filme: Stampede",
        genero: "Anime / Aventura",
        imagem: "https://m.media-amazon.com/images/I/91rrgo7knjL._AC_UF894,1000_QL80_.jpg"
    },
    {
        nome: "One Piece Filme: Red",
        genero: "Anime / Aventura",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/8/8c/Cartaz_do_filme_One_Piece_Film_Red.png"
    },
    {
        nome: "Naruto",
        genero: "Anime / Aventura",
        imagem: "https://br.web.img3.acsta.net/pictures/16/04/11/16/56/089875.jpg"
    },
    {
        nome: "Naruto Shippuden",
        genero: "Anime / Aventura",
        imagem: "https://i.pinimg.com/736x/19/6b/47/196b47b2eb15d83edf012429669d5155.jpg"
    },
    {
        nome: "Boruto",
        genero: "Anime / Aventura",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/a/ae/Boruto_-_Naruto_o_Filme.png/revision/latest?cb=20220801223454&path-prefix=pt-br"
    },
    {
        nome: "Yu-Gi-Oh!",
        genero: "Anime / Jogos",
        imagem: "https://i.pinimg.com/236x/d4/d9/a0/d4d9a00b920f5a59d3001e6b6011d22b.jpg"
    },
    {
        nome: "Yu-Gi-Oh! Duel Monsters",
        genero: "Anime / Jogos",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/e/e0/Yu-Gi-Oh_-_DVD_7.png"
    },
    {
        nome: "Yu-Gi-Oh! GX",
        genero: "Anime / Jogos",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/0/06/Yu-Gi-Oh%21_GX.jpg/revision/latest?cb=20250316000702&path-prefix=pt-br"
    },
    {
        nome: "Yu-Gi-Oh! 5D's",
        genero: "Anime / Jogos",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/8/8c/YGO_5DS.jpg/revision/latest?cb=20201105165118&path-prefix=pt-br"
    },
    {
        nome: "Yu-Gi-Oh! ZEXAL",
        genero: "Anime / Jogos",
        imagem: "https://media.themoviedb.org/t/p/w500/lHOkQJs8oPvU5idZIcjzor7T4m3.jpgg"
    },
    {
        nome: "Yu-Gi-Oh! ARC-V",
        genero: "Anime / Jogos",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/8/84/Yu-Gi-Oh_Arc_V_-_DVD_1.jpg"
    },
    {
        nome: "Yu-Gi-Oh! VRAINS",
        genero: "Anime / Jogos",
        imagem: "https://m.media-amazon.com/images/M/MV5BYjRhYmRhOGYtOThiYy00YjI0LThkMjAtNDBhYTYzNzU3ZTM2XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Yu-Gi-Oh! SEVENS",
        genero: "Anime / Jogos",
        imagem: "https://m.media-amazon.com/images/M/MV5BMjU0NTdiMWItNGY3OC00M2U5LThjNGUtMWJlMTVlNWNmZjdmXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Yu-Gi-Oh! GO RUSH!!",
        genero: "Anime / Jogos",
        imagem: "https://m.media-amazon.com/images/M/MV5BYzgwOWVjZWQtMDgwNy00YzRkLTg1ZWEtYzcyNDJjYTI1YmRmXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Bleach",
        genero: "Anime / Ação",
        imagem: "https://upload.wikimedia.org/wikipedia/en/7/72/Bleachanime.png"
    },
    {
        nome: "Bleach: A Guerra Sangrenta de Mil Anos",
        genero: "Anime / Ação",
        imagem: "https://i.redd.it/aphu74h5y3g91.jpg"
    },
    {
        nome: "Bleach: Memories of Nobody",
        genero: "Anime / Ação",
        imagem: "https://m.media-amazon.com/images/I/51SMzufkfwL._AC_UF1000,1000_QL80_.jpg"
    },
    {
        nome: "Bleach: The DiamondDust Rebellion",
        genero: "Anime / Ação",
        imagem: "https://upload.wikimedia.org/wikipedia/en/f/f6/Bleach_-_The_DiamondDust_Rebellion.jpg"
    },
    {
        nome: "Bleach: Fade to Black",
        genero: "Anime / Ação",
        imagem: "https://m.media-amazon.com/images/M/MV5BNTg0ZGQwM2MtOTU2Yy00ODE1LTg3NmUtZjMwYWM0YTM5ZTFkXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Bleach: The Hell Verse",
        genero: "Anime / Ação",
        imagem: "https://m.media-amazon.com/images/M/MV5BNDg1NzFhYjctNDY4MC00ODY5LWJlMzQtYTRhNzZjMjBmODI1XkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Bleach (2018)",
        genero: "Ação / Fantasia",
        imagem: "https://m.media-amazon.com/images/M/MV5BYzQ0ZDM0MDYtZGI4YS00YjI5LTllNjktODI4YWZjYzA3MTkzXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Sword Art Online",
        genero: "Anime / Ação",
        imagem: "https://media.themoviedb.org/t/p/w500/9m8bFIXPg26taNrFSXGwEORVACD.jpg"
    },
    {
        nome: "Sword Art Online Alternative: Gun Gale Online",
        genero: "Anime / Ação",
        imagem: "https://m.media-amazon.com/images/M/MV5BMDkwZGY3OTAtZWFhNi00YTFiLWFjYTktYzJhNWJkNzhmZTkyXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Hunter x Hunter (1999)",
        genero: "Anime / Aventura",
        imagem: "https://media.themoviedb.org/t/p/w500/tddoUoSGKrVNV4LEMVmkd8y96XD.jpg"
    },
    {
        nome: "Hunter x Hunter (2011)",
        genero: "Anime / Aventura",
        imagem: "https://m.media-amazon.com/images/I/71aoeOhdNnL.jpg"
    },
    {
        nome: "Demon Slayer",
        genero: "Anime / Ação",
        imagem: "https://a.storyblok.com/f/178900/2000x3000/184285bd53/dsky-sb_crunchyroll_base-assets_2x3_2000x3000.jpeg/m/filters:quality(95)format(webp)"
    },
    {
        nome: "Attack on Titan",
        genero: "Anime / Ação",
        imagem: "https://www.ucicinemas.com.br/Content/Upload/Filmes/Posters/8569/filme_8569.jpg"
    },
    {
    nome: "Jujutsu Kaisen",
    genero: "Anime / Ação",
    imagem: "https://upload.wikimedia.org/wikipedia/en/4/46/Jujutsu_kaisen.jpg"
    },
    {
        nome: "Death Note",
        genero: "Anime / Suspense",
        imagem: "https://upload.wikimedia.org/wikipedia/en/6/6f/Death_Note_Vol_1.jpg"
    },
    {
        nome: "Death Note: Live Action",
        genero: "Suspense / Sobrenatural",
        imagem: "https://m.media-amazon.com/images/M/MV5BYTdkYmNjMzQtZWRiZC00ZjA4LWE4YzQtZTEyZjQ3OGQxNjM2XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },  
    {
        nome: "One Punch Man",
        genero: "Anime / Ação",
        imagem: "https://m.media-amazon.com/images/I/71OSmB6lQBL._AC_UF894,1000_QL80_.jpg"
    },
    {
        nome: "Solo Leveling",
        genero: "Anime / Fantasia",
        imagem: "https://a.storyblok.com/f/178900/1000x1413/8038a06220/solo-leveling-key-visual.jpg/m/filters:quality(95)format(webp)"
    },
    {
        nome: "My Hero Academy",
        genero: "Anime / Super-heróis",
        imagem: "https://m.media-amazon.com/images/I/71gDaWSC8zL._AC_UF894,1000_QL80_.jpg"
    },
    {
        nome: "JoJo's Bizarre Adventure",
        genero: "Anime / Ação",
        imagem: "https://m.media-amazon.com/images/I/81IF6cvmg8L._AC_UF894,1000_QL80_.jpg"
    },
    {
        nome: "InuYasha",
        genero: "Anime / Fantasia",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/b/b5/Inuyasha.png/revision/latest?cb=20250212120930&path-prefix=pt-br"
    },
    {
        nome: "InuYasha: O Ato Final",
        genero: "Anime / Fantasia",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/9/9d/Inuyasha_-_The_Final_Act.png/revision/latest?cb=20221016205934&path-prefix=pt-br"
    },
    {
        nome: "Yashahime: Princess Half-Demon",
        genero: "Anime / Fantasia",
        imagem: "https://m.media-amazon.com/images/M/MV5BNzZhOWQ4MTYtYzQ5OS00YTlmLTk5MTUtYjE5MmE2ZDI5Yjg5XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Vinland Saga",
        genero: "Anime / Histórico",
        imagem: "https://br.web.img2.acsta.net/c_310_420/pictures/19/09/16/17/09/4903250.jpg"
    },
    {
        nome: "Berserk (1997)",
        genero: "Anime / Fantasia ",
        imagem: "https://i.redd.it/1ut16y4s6rsb1.jpg"
    },
    {
        nome: "Berserk (2016)",
        genero: "Anime / Fantasia",
        imagem: "https://m.media-amazon.com/images/M/MV5BOTY0ZGMwZmEtNDVmMy00OWJmLWFlNjEtMGZkNTdlN2EzOWVmXkEyXkFqcGc@._V1_QL75_UX190_CR0,2,190,281_.jpg"
    },
    {
        nome: "Berserk: A Era de Ouro",
        genero: "Anime / Fantasia",
        imagem: "https://m.media-amazon.com/images/M/MV5BYmYwZGE5OGItOGYzNC00OTM3LThhYjEtMmU4OGMwYmIxYjQxXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Kenichi: O Discípulo Mais Poderoso",
        genero: "Anime / Artes Marciais",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/1/16/Kenichi.png/revision/latest/scale-to-width-down/1200?cb=20251029152035&path-prefix=pt-br"
    },
    {
        nome: "Kenichi: O Discípulo Mais Poderoso - O Ataque das Trevas",
        genero: "Anime / Artes Marciais",
        imagem: "https://image.pmgstatic.com/cache/resized/w663/files/images/film/photos/158/715/158715198_51349a.jpg"
    },
    {
        nome: "Haikyu!!",
        genero: "Anime / Esporte",
        imagem: "https://m.media-amazon.com/images/I/71DRngOUBAS._AC_UF894,1000_QL80_.jpg"
    },
    {
        nome: "Haikyu!! A Batalha da Lixeira",
        genero: "Anime / Esporte",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqJ6g3xp9otQVjvXmV584fi5J20ImZUKwnyg&s"
    },
    {
        nome: "Yowamushi Pedal",
        genero: "Anime / Esporte",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQM1G6Mhf8ThBmlegjF5VDrTzNDsIce3KUGAg&s"
    },
    {
        nome: "Blue Lock",
        genero: "Anime / Futebol",
        imagem: "https://cdn.cineart.com.br/vibezz_384461161.jpg"
    },
    {
        nome: "7 Pecados Capitais",
        genero: "Anime / Fantasia",
        imagem: "https://m.media-amazon.com/images/I/81+RfwDVm2L._AC_UF894,1000_QL80_.jpg"
    },
    {
        nome: "7 Pecados Capitais: Os Quatro Cavaleiros do Apocalipse",
        genero: "Anime / Fantasia",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/b/b3/Os_Sete_Pecados_Capitais_-_Os_Quatro_Cavaleiros_do_Apocalipse.png/revision/latest?cb=20240127145349&path-prefix=pt-br"
    },
    {
        nome: "Neon Genesis Evangelion",
        genero: "Anime / Ficção Científica",
        imagem: "https://image.tmdb.org/t/p/original/nvpc6O6BOtJhdVSIHCJA6KlHbf3.jpg"
    },
    {
        nome: "Initial D",
        genero: "Anime / Corrida",
        imagem: "https://m.media-amazon.com/images/M/MV5BMWYzYWE3N2YtZDI0Yy00ZWU2LWI3YzgtMzEyNTg0ZjFmNWZjXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Fullmetal Alchemist",
        genero: "Anime / Fantasia",
        imagem: "https://i.pinimg.com/564x/26/4e/c9/264ec9d43fb4c2c4fbc0a976b42cb05a.jpg"
    },
    {
        nome: "Fullmetal Alchemist: Brotherhood",
        genero: "Anime / Fantasia",
        imagem: "https://upload.wikimedia.org/wikipedia/en/7/7e/Fullmetal_Alchemist_Brotherhood_key_visual.png"
    },
    {
        nome: "Kakegurui",
        genero: "Anime / Suspense",
        imagem: "https://wallpapers.com/images/hd/fotos-de-kakegurui-yki8jdhf4h8efmdw.jpg"
    },
    {
        nome: "Kakegurui Twin",
        genero: "Anime / Suspense",
        imagem: "https://media.themoviedb.org/t/p/w500/f3X6xSakh5vnzXneRhfGWYOgEYR.jpg"
    },
    {
        nome: "Capitão Tsubasa",
        genero: "Anime / Futebol",
        imagem: "https://m.media-amazon.com/images/I/61rgi37bs0L._AC_UF894,1000_QL80_.jpg"
    },
    {
        nome: "Shin Capitão Tsubasa",
        genero: "Anime / Futebol",
        imagem: "https://image.tmdb.org/t/p/original/kyy5VG2sGExLTnrRXFTZ41srN76.jpgg"
    },
    {
        nome: "Capitão Tsubasa J",
        genero: "Anime / Futebol",
        imagem: "https://static.wikia.nocookie.net/captaintsubasa/images/6/6b/J_POSTER.jpg/revision/latest?cb=20230421114151"
    },
    {
        nome: "Capitão Tsubasa - Rumo ao Sonho",
        genero: "Anime / Futebol",
        imagem: "https://m.media-amazon.com/images/M/MV5BZTgzMjFiNTUtZTA3ZS00YTQ4LTg2OWItY2Y3ZThlNmE1ZjQ4XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Capitão Tsubasa (2018)",
        genero: "Anime / Futebol",
        imagem: "https://m.media-amazon.com/images/M/MV5BOGQyYTAxZDctNTlhNS00MzJhLWE5ODQtMDY0ZDNmNTZhODFkXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Capitão Tsubasa: Arco da Juventude",
        genero: "Anime / Futebol",
        imagem: "https://a.storyblok.com/f/178900/960x1352/decd25056e/captain-tsubasa-staffel-2-die-junioren-jp-kv-2x3.jpg/m/filters:quality(95)format(webp)"
    },
    {
        nome: "Dragon Ball",
        genero: "Anime / Aventura",
        imagem: "https://i.pinimg.com/736x/3d/e8/29/3de829014469a264e249c049e3ba551f.jpg"
    },
    {
        nome: "Dragon Ball Z",
        genero: "Anime / Ação",
        imagem: "https://m.media-amazon.com/images/I/81fhdW8tx3L.jpg"
    },
    {
        nome: "Dragon Ball Z Kai",
        genero: "Anime / Ação",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/f/f0/Dragon_Ball_Z_Kai.png/revision/latest/scale-to-width-down/1200?cb=20241011230603&path-prefix=pt-br"
    },
    {
        nome: "Dragon Ball GT",
        genero: "Anime / Aventura",
        imagem: "https://i.pinimg.com/474x/5b/2d/7e/5b2d7ef86cf9d96195226d612b66a7e7.jpg"
    },
    {
        nome: "Dragon Ball Super",
        genero: "Anime / Ação",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/7/74/Dragon_Ball_Super_Key_visual.jpg"
    },
    {
        nome: "Dragon Ball Daima",
        genero: "Anime / Ação",
        imagem: "https://i.pinimg.com/736x/8f/a7/ca/8fa7cae15264c86a0892f2a72da16561.jpg"
    },
    {
        nome: "Dragon Ball: A Lenda de Shenlong",
        genero: "Anime / Ação",
        imagem: "https://m.media-amazon.com/images/M/MV5BNTA5ZTBiZDEtZDk5Yi00NDA4LTk4MTItMGMwMGQ4NTBhNTc3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Dragon Ball: O Castelo do Diabo",
        genero: "Anime / Aventura",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/bdada811d0e00ac1168cc3e191a1d0c9187fb90d03ec34645fe17b9064371583.png"
    },
    {
        nome: "Dragon Ball: Uma Aventura Mística",
        genero: "Anime / Aventura",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/97b2a2b02bbfa2b602267ee28052154e182832503b0a37f473980b5db6b83ad2.png"
    },
    {
        nome: "Dragon Ball: The Path to Power",
        genero: "Anime / Aventura",
        imagem: "https://m.media-amazon.com/images/M/MV5BODczMjJmODEtODZiYS00OTNhLWFiMzktNTIzMDM4NTlmNTk3XkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Dragon Ball Z: O Resgate de Gohan",
        genero: "Anime / Ação",
        imagem: "https://play-lh.googleusercontent.com/proxy/45cKhe4lz7cwvyr0MamfKHCD2W5k5b4ziiFYuoLBplPPlqZS9a3sVX_OxbTiDVvAH2XlgJPxBQCAJPFFDSkYBthGoFIe8_LO2aYPjp0A4LhYKvbrI6AYfQK4t5OIasvIuNumXnjupGy7Wpb5byVPp9DgYrbIQJdSJUI2ww"
    },
    {
        nome: "Dragon Ball Z: O Homem Mais Forte do Mundo",
        genero: "Anime / Ação",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/f448c84555f46ab63825740a438814780b371420f5d77871010af466e38ed129.png"
    },
    {
        nome: "Dragon Ball Z: A Árvore do Poder",
        genero: "Anime / Ação",
        imagem: "https://m.media-amazon.com/images/M/MV5BMTJiMGJlNDQtZDkwZS00MDNiLWIyMDUtYWYyMzI1MmQ0ODFhXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Dragon Ball Z: Goku, o Super Sayajin",
        genero: "Anime / Ação",
        imagem: "https://m.media-amazon.com/images/M/MV5BNjE0OTMzZmQtZmYxMi00YzcxLTkzZmYtOTEwMDlkZjI2YTE3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Dragon Ball Z: A Vingança de Cooler",
        genero: "Anime / Ação",
        imagem: "https://play-lh.googleusercontent.com/Z785Y9L_vb-jXQaHBrlA6BEjZXq0OLkLMxy37mKNXRkdlQvsqRLy4a88YC9m2eoI0l3_DoXZsb9vQ_bKz0I"
    },
    {
        nome: "Dragon Ball Z: O Retorno do Cooler",
        genero: "Anime / Ação",
        imagem: "https://m.media-amazon.com/images/M/MV5BMTA3OGNiYzItNGNlYy00NGRiLWEwODUtMTJjZTMxNzVjYTY1XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Dragon Ball Z: O Retorno dos Androides",
        genero: "Anime / Ação",
        imagem: "https://m.media-amazon.com/images/M/MV5BMmIyYWMwMzgtNzY4NC00MjM5LTkxNWMtMDg1NWE3ODMxODNlXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Dragon Ball Z: O Poder Invencível",
        genero: "Anime / Ação",
        imagem: "https://m.media-amazon.com/images/M/MV5BN2U0MzdjOTItNDg5NS00NWQ0LWE5ZWEtZmRjNDVmY2NmZDFjXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Dragon Ball Z: O Combate Final Bio-Broly",
        genero: "Anime / Ação",
        imagem: "https://static.wikia.nocookie.net/dragonball/images/f/ff/DBZ_THE_MOVIE_NO._11.jpg/revision/latest/thumbnail/width/360/height/360?cb=20150916174206&path-prefix=pt-br"
    },
    {
        nome: "Dragon Ball Z: O Renascimento da Fusão",
        genero: "Anime / Ação",
        imagem: "https://m.media-amazon.com/images/M/MV5BNjIyNGY0OWYtY2JlNS00ODVjLWJiODEtYWNlNWZjNDMzZjUzXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Dragon Ball Z: O Golpe do Dragão",
        genero: "Anime / Ação",
        imagem: "https://m.media-amazon.com/images/M/MV5BNjU2Mzg1NGItMzZkZS00ODYzLWEwMWItNGNiZTczM2U3M2MxXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Dragon Ball Z: A Batalha dos Deuses",
        genero: "Anime / Ação",
        imagem: "https://www.guiadasemana.com.br/contentFiles/system/pictures/2013/10/94527/original/dbz-batalha-dos-deuses.jpg"
    },
    {
        nome: "Dragon Ball Z: O Renascimento de Freeza",
        genero: "Anime / Ação",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/2/27/Dragon_Ball_Z_O_Renascimento_de_Freeza.jpg"
    },
    {
        nome: "Dragon Ball Super: Broly",
        genero: "Anime / Ação",
        imagem: "https://m.media-amazon.com/images/M/MV5BYjYzMzRhZWItYzhhZi00MDg1LThmZmItYTUzYzdiYTNjNjQ0XkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Dragon Ball Super: Super Hero",
        genero: "Anime / Ação",
        imagem: "https://m.media-amazon.com/images/M/MV5BYzI2YjU1Y2EtZjY4NS00NzgyLWE1OWUtNDU3NTc3YTdjMWFlXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Dragon Ball Evolution",
        genero: "Ação / Fantasia",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/a/a6/DragonballEvolution.jpg"
    },
    {
        nome: "Tokyo Ghoul",
        genero: "Anime / Terror",
        imagem: "https://m.media-amazon.com/images/I/71aIUtWoqHL._AC_UF1000,1000_QL80_.jpg"
    },
    {
        nome: "Chainsaw Man",
        genero: "Anime / Ação",
        imagem: "https://static.wikia.nocookie.net/chainsaw-man/images/3/3c/Img_chainsaw_man_anime.jpg/revision/latest?cb=20221114161118&path-prefix=pt-br"
    },
    {
        nome: "Your Name",
        genero: "Anime / Romance",
        imagem: "https://ingresso-a.akamaihd.net/prd/img/movie/your-name/f345ddfa-e1d5-4e38-93ad-314a3cb51861.webp"
    },
    {
        nome: "A Voz do Silêncio",
        genero: "Anime / Drama",
        imagem: "https://m.media-amazon.com/images/M/MV5BYzQ2YTM2NmYtZjEzMS00M2NiLWI3NjQtNjIyMDEzMmQ1ZDkxXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Pokémon: O Início",
        genero: "Anime / Aventura",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyWyIZ1baU3WxvvdmInKHw4ZKaKU9tOJyTnA&s"
    },
    {
        nome: "Pokémon: Ouro e Prata",
        genero: "Anime / Aventura",
        imagem: "https://m.media-amazon.com/images/I/617ip1m1AjL._AC_UF1000,1000_QL80_.jpg"
    },
    {
        nome: "Pokémon: Rubi e Safira",
        genero: "Anime / Aventura",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvNufyNSF0x8IdLQ7pFxdFQZTdYIAqJUN5TA&s"
    },
    {
        nome: "Pokémon: Diamante e Pérola",
        genero: "Anime / Aventura",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/6/6b/DP_main_EN.jpg/revision/latest?cb=20220413163736&path-prefix=pt-br"
    },
    {
        nome: "Pokémon: Preto e Branco",
        genero: "Anime / Aventura",
        imagem: "https://static.wikia.nocookie.net/vozesportuguesas/images/6/6d/Pokemon_preto_e_branco.jpg/revision/latest?cb=20200612231123&path-prefix=pt"
    },
    {
        nome: "Pokémon XY",
        genero: "Anime / Aventura",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/4/4f/Xy-anime-poster.jpg/revision/latest/scale-to-width-down/1200?cb=20231204164316&path-prefix=pt-br"
    },
    {
        nome: "Pokémon XYZ",
        genero: "Anime / Aventura",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/7/72/XYZ_Poster.png/revision/latest/scale-to-width/360?cb=20250109043036&path-prefix=pt-br"
    },
    {
        nome: "Pokémon: Sol e Lua",
        genero: "Anime / Aventura",
        imagem: "https://br.web.img3.acsta.net/img/45/d3/45d346de2d5a8393bd17d952ff3c8986.jpg"
    },
    {
        nome: "Pokémon: Jornadas",
        genero: "Anime / Aventura",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/c/ce/Topopokemonjourneys.jpg/revision/latest/scale-to-width-down/1200?cb=20231204151323&path-prefix=pt-br"
    },
    {
        nome: "Pokémon: Horizontes",
        genero: "Anime / Aventura",
        imagem: "https://image.tmdb.org/t/p/original/gvT5IBN2syZjlJdPppd6LfxIX2D.jpg"
    },
    {
        nome: "Pokémon: O Filme - Mewtwo Contra-Ataca",
        genero: "Anime / Aventura",
        imagem: "https://static.wikia.nocookie.net/pokepediabr/images/8/83/Filme_1_poster.png/revision/latest?cb=20211230193820&path-prefix=pt-br"
    },
    {
        nome: "Pokémon o Filme 2000: O Poder de Um",
        genero: "Anime / Aventura",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZJ1GEkKUwASBWFb075AcU7xKAC85iWNWdjQ&s"
    },
    {
        nome: "Pokémon: O Feitiço dos Unown",
        genero: "Anime / Aventura",
        imagem: "https://image.tmdb.org/t/p/w500/vqUWAVNetRIIQC6I0UDnubz8Qw3.jpg"
    },
    {
        nome: "Pokémon: Viajantes do Tempo - Celebi, a Voz da Floresta",
        genero: "Anime / Aventura",
        imagem: "https://m.media-amazon.com/images/M/MV5BN2QxODA0YjItYzljNS00MDAxLTg3MWItZGQ4NTA2NTBhODc2XkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Pokémon o Filme: Heróis",
        genero: "Anime / Aventura",
        imagem: "https://m.media-amazon.com/images/M/MV5BMjAxOTQ2MjMzN15BMl5BanBnXkFtZTYwOTQwMDE3._V1_.jpg"
    },
    {
        nome: "Pokémon: Jirachi, Realizador de Desejos",
        genero: "Anime / Aventura",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/23c3570ffe37563a855ba8356a916f17af78d01608e07e238aae00c9c4cac3fc.png"
    },
    {
        nome: "Pokémon: Alma Gêmea",
        genero: "Anime / Aventura",
        imagem: "https://br.web.img2.acsta.net/pictures/23/01/30/18/03/5489832.png"
    },
    {
        nome: "Pokémon: Lucario e o Mistério de Mew",
        genero: "Anime / Aventura",
        imagem: "https://play-lh.googleusercontent.com/qvdMtg9tLd4xhd2odaxrky0yEWl4VoZzMIpYmyjrM1w8RQWX1iHLFYAfRdrzFxBCldg81g"
    },
    {
        nome: "Pokémon: Ranger e o Lendário Templo do Mar",
        genero: "Anime / Aventura",
        imagem: "https://br.web.img3.acsta.net/pictures/19/11/28/11/47/1941180.jpg"
    },
    {
        nome: "Pokémon: O Pesadelo de Darkrai",
        genero: "Anime / Aventura",
        imagem: "https://br.web.img2.acsta.net/pictures/20/09/01/22/15/3121578.jpg"
    },
    {
        nome: "Pokémon: Giratina e o Cavaleiro do Céu",
        genero: "Anime / Aventura",
        imagem: "https://br.web.img2.acsta.net/pictures/20/09/01/22/56/5539132.jpg"
    },
    {
        nome: "Pokémon: Arceus e a Jóia da Vida",
        genero: "Anime / Aventura",
        imagem: "https://play-lh.googleusercontent.com/TNODyuYza3O2FxI5XmHkC_O1ycWVHhojJJbhedXg0lOuNX12NA_G07EA_q-y5UfKZsc3iw"
    },
    {
        nome: "Pokémon: Zoroark Mestre das Ilusões",
        genero: "Anime / Aventura",
        imagem: "https://br.web.img2.acsta.net/pictures/22/07/20/18/18/0478338.jpg"
    },
    {
        nome: "Pokémon o Filme: Preto - Victini e Reshiram",
        genero: "Anime / Aventura",
        imagem: "https://br.web.img2.acsta.net/pictures/20/09/02/20/05/4073282.jpg"
    },
    {
        nome: "Pokémon o Filme: Branco - Victini e Zekrom",
        genero: "Anime / Aventura",
        imagem: "https://br.web.img2.acsta.net/c_310_420/pictures/20/09/02/20/28/3460772.jpg"
    },
    {
        nome: "Pokémon o Filme: Kyurem Contra a Espada da Justiça",
        genero: "Anime / Aventura",
        imagem: "https://br.web.img3.acsta.net/pictures/20/09/02/22/11/5068211.jpg"
    },
    {
        nome: "Pokémon o Filme: Genesect e a Lenda Revelada",
        genero: "Anime / Aventura",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdu4BfUYa5-ciPYclLcRP7KYgHb_ygtao8dw&s"
    },
    {
        nome: "Pokémon o Filme: Diancie e o Casulo da Destruição",
        genero: "Anime / Aventura",
        imagem: "https://play-lh.googleusercontent.com/B_bxNJ1TRuYhh-CHiDCaE7KQ7Sd_2NKUWNhyiGXaPcFynhC5S7s-HBxj3l4SmduAeXyj"
    },
    {
        nome: "Pokémon o Filme: Hoopa e o Duelo Lendário",
        genero: "Anime / Aventura",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/8e7e351ad690bd5834ba0a4230fe86dddbc1ad61102158194a6450d5e05db6eb.jpg"
    },
    {
        nome: "Pokémon o Filme: Volcanion e a Maravilha Mecânica",
        genero: "Anime / Aventura",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/d7ab8020c9c6b8c9692c0d31e22c3f18fbdf5907eb5621a218e1f7d4add19847.jpg"
    },
    {
        nome: "Pokémon o Filme: Eu Escolho Você!",
        genero: "Anime / Aventura",
        imagem: "https://ingresso-a.akamaihd.net/img/cinema/cartaz/19981-cartaz.jpg"
    },
    {
        nome: "Pokémon o Filme: O Poder de Todos",
        genero: "Anime / Aventura",
        imagem: "https://play-lh.googleusercontent.com/UhmxP_WxYVhvXKZGHiuGAs0bkrM8U2FdXRenbjW3lP947yBuhlH30t5GjSJK3Qzp6_M"
    },
    {
        nome: "Pokémon: Mewtwo Contra-Ataca - Evolução",
        genero: "Anime / Aventura",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpeZm5EYJYu-fOFBR9DI_xFWN4qdIRRTBsGg&s"
    },
    {
        nome: "Pokémon o Filme: Segredos da Selva",
        genero: "Anime / Aventura",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXYUz0VLv0PrGcaRdypWDdiB8YmlMGLcCUMw&s"
    },
    {
        nome: "Pokémon: Detetive Pikachu",
        genero: "Aventura / Fantasia",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/fa3919a173a8b576755e6103a05adbcd6d5cd3c84b6cbeee9c132aa277077b6f.jpg"
    },
    {
        nome: "Os Cavaleiros do Zodíaco",
        genero: "Anime / Ação",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQjiL364frbTFCYz14idPSvlOAG3bW3McfyA&s"
    },
    {
        nome: "Os Cavaleiros do Zodíaco: Saga de Hades",
        genero: "Anime / Ação",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/a/a4/CDZSHInfierno.jpg/revision/latest/scale-to-width/360?cb=20211024014831&path-prefix=pt-br"
    },
    {
        nome: "Os Cavaleiros do Zodíaco: The Lost Canvas",
        genero: "Anime / Ação",
        imagem: "https://www.cavzodiaco.com.br/images09/poster_lc_brasil.jpg"
    },
    {
        nome: "Os Cavaleiros do Zodíaco: Ômega",
        genero: "Anime / Ação",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/8/86/Saint_Seiya_Omega.webp/revision/latest?cb=20250419142705&path-prefix=pt-br"
    },
    {
        nome: "Os Cavaleiros do Zodíaco: Alma de Ouro",
        genero: "Anime / Ação",
        imagem: "https://image.tmdb.org/t/p/original/39qqUS2EDpiYGfkshiUZ69K61Uq.jpg"
    },
    {
        nome: "Os Cavaleiros do Zodíaco: Saintia Shô",
        genero: "Anime / Ação",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/8/80/Os_Cavaleiros_do_Zod%C3%ADaco-_Saintia_Sh%C3%B4.png/revision/latest?cb=20240214195713&path-prefix=pt-br"
    },
    {
        nome: "Os Cavaleiros do Zodíaco: Batalha Pelo Santuário",
        genero: "Anime / CGI",
        imagem: "https://i0.wp.com/geekpopnews.com.br/wp-content/uploads/2023/11/kotz_3.jpg?resize=505%2C720&ssl=1"
    },
    {
        nome: "Cavaleiros do Zodíaco: O Santo Guerreiro",
        genero: "Anime / Ação",
        imagem: "https://static.wikia.nocookie.net/saintseya/images/b/b2/O_santo_guerreiro_001.png/revision/latest?cb=20130128125745&path-prefix=pt"
    },
    {
        nome: "Cavaleiros do Zodíaco: A Batalha dos Deuses",
        genero: "Anime / Ação",
        imagem: "https://static.wikia.nocookie.net/saintseya/images/5/57/Sant_Seiya_-_A_Grande_Batalha_dos_Deuses.png/revision/latest?cb=20130127183704&path-prefix=pt"
    },
    {
        nome: "Cavaleiros do Zodíaco: A Lenda dos Defensores de Atena",
        genero: "Anime / Ação",
        imagem: "https://static.wikia.nocookie.net/saintseya/images/c/c7/A_lenda_dos_cavaleiros_de_atena.png/revision/latest?cb=20140319213106&path-prefix=pt"
    },
    {
        nome: "Cavaleiros do Zodíaco: Os Guerreiros do Armagedon",
        genero: "Anime / Ação",
        imagem: "https://static.wikia.nocookie.net/saintseya/images/9/93/Guerreiros_do_Armagedon_Dominio_Publico.png/revision/latest?cb=20140319213754&path-prefix=pt"
    },
    {
        nome: "Cavaleiros do Zodíaco: Prólogo do Céu",
        genero: "Anime / Ação",
        imagem: "https://cdn.ome.lt/iPjO2SflwP538nCPzqorsHr8KL0=/253x334/smart/filters:format(webp)/extras/capas/Cavaleiros-do-Zodiaco-Prologo-do-Ceu.jpg"
    },
    {
        nome: "Cavaleiros do Zodíaco: A Lenda do Santuário",
        genero: "Anime / Ação",
        imagem: "https://br.web.img3.acsta.net/pictures/14/07/08/16/50/413442.jpg"
    },
    {
        nome: "Cavaleiros do Zodíaco: O Começo",
        genero: "Ação / Fantasia",
        imagem: "https://m.media-amazon.com/images/M/MV5BZjEyNjMzY2QtMjE3YS00YWUwLWE2NmMtYTU3NDU5ZGZlM2ZjXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "The Office (US)",
        genero: "Comédia",
        imagem: "https://image.tmdb.org/t/p/w500/qWnJzyZhyy74gjpSjIXWmuk0ifX.jpg"
    },
    {
        nome: "Friends",
        genero: "Comédia",
        imagem: "https://m.media-amazon.com/images/I/61MCA0tVxSL._AC_UF894,1000_QL80_.jpg"
    },
    {
        nome: "The Big Bang Theory",
        genero: "Comédia",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/9/9a/Big-bang-theory_Temporada_12_poster.jpg"
    },
    {
        nome: "Young Sheldon",
        genero: "Comédia",
        imagem: "https://m.media-amazon.com/images/I/71k8SnFl71L._AC_UF894,1000_QL80_.jpg"
    },
    {
        nome: "Two and a Half Men",
        genero: "Comédia",
        imagem: "https://m.media-amazon.com/images/M/MV5BMzI2ZDMyNGEtNmIwOS00NTI1LThlZDctYzYzYmE3NDNlNTJlXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "How I Met Your Mother",
        genero: "Comédia",
        imagem: "https://m.media-amazon.com/images/M/MV5BNjg1MDQ5MjQ2N15BMl5BanBnXkFtZTYwNjI5NjA3._V1_.jpg"
    },
    {
        nome: "How I Met Your Father",
        genero: "Comédia",
        imagem: "https://preview.redd.it/cancelling-how-i-met-your-father-was-a-mistake-v0-h7d4b686sb2e1.jpeg?width=640&crop=smart&auto=webp&s=f177f416d1137d3d5559fe4e77649937c3281600"
    },
    {
        nome: "Henry Danger",
        genero: "Comédia",
        imagem: "https://br.web.img3.acsta.net/pictures/16/09/27/17/12/255464.jpg"
    },
    {
        nome: "Força Danger",
        genero: "Comédia",
        imagem: "https://media.themoviedb.org/t/p/w500/3VZuZpdSAlfyo0KtnCiROnFRr1t.jpg"
    },
    {
        nome: "Os Thundermans",
        genero: "Comédia / Super-heróis",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMtcgySA4uXsLTXrtQNE5Z3EEIo4ZsjsnX6w&s"
    },
    {
        nome: "Os Thundermans: Disfarçados",
        genero: "Comédia / Super-heróis",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/c/c3/Os_Thundermans_Disfar%C3%A7ados.png/revision/latest?cb=20260204050139&path-prefix=pt-br"
    },
    {
        nome: "iCarly",
        genero: "Comédia",
        imagem: "https://m.media-amazon.com/images/I/81ySuVM+tBL._AC_UF894,1000_QL80_.jpg"
    },
    {
        nome: "New Girl",
        genero: "Comédia",
        imagem: "https://m.media-amazon.com/images/M/MV5BMTQ5MzM1NzMwMl5BMl5BanBnXkFtZTgwNjQ2MzI2NzE@._V1_.jpg"
    },
    {
        nome: "The Nanny",
        genero: "Comédia",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/1/1f/TheNannyPoster.jpg"
    },
    {
        nome: "Todo Mundo Odeia o Chris",
        genero: "Comédia",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYL26APA_6ZUM8pwnJkL9XiF9SEoCvhfpDAg&s"
    },
    {
        nome: "Um Maluco no Pedaço",
        genero: "Comédia",
        imagem: "https://media.themoviedb.org/t/p/w500/onTkkSKPO0O8VOyB9iscBiia2c9.jpg"
    },
    {
        nome: "Eu, a Patroa e as Crianças",
        genero: "Comédia",
        imagem: "https://image.tmdb.org/t/p/original/huMehRjXBkFkO9BWPly1635y0J0.jpg"
    },
    {
        nome: "Parks and Recreation",
        genero: "Comédia",
        imagem: "https://m.media-amazon.com/images/M/MV5BNDlhMzAwNTAtNTk2NS00MTdkLWE3ZWYtMDU0MTFiYmU2ZTc0XkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Detetives do Prédio Azul",
        genero: "Infantil / Mistério",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0l13xag_R0LtvGEG3ub_LTBqWQvytmbMWhg&s"
    },
    {
        nome: "Carrossel",
        genero: "Infantil / Drama",
        imagem: "https://image.tmdb.org/t/p/original/3OpTb80gvYF34LPJNpvDPtnzIcM.jpg"
    },
    {
        nome: "Chiquititas",
        genero: "Infantil / Drama",
        imagem: "https://media.themoviedb.org/t/p/w500/rT6FXnFMU9xkzGaISTnCCkJ3fOo.jpg"
    },
    {
        nome: "As Aventuras de Poliana",
        genero: "Infantil / Drama",
        imagem: "https://media.themoviedb.org/t/p/w500/162Z6c7TjBF78LnLYFKqNEZ3ov9.jpg"
    },
    {
        nome: "Chaves",
        genero: "Comédia",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRk774Kq_0r8g7YsvXykj9YSdhnklf_7y8w7w&s"
    },
    {
        nome: "Chapolin Colorado",
        genero: "Comédia",
        imagem: "https://image.tmdb.org/t/p/original/nuOrzFX2UrfCFWDKE6sBdugoKeP.jpg"
    },
    {
        nome: "Chespirito: Sem Querer Querendo",
        genero: "Comédia",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/0/0d/Chespirito-_Sem_Querer_Querendo.webp"
    },
    {
        nome: "Chaves: O Desenho Animado",
        genero: "Animação / Comédia",
        imagem: "https://br.web.img3.acsta.net/pictures/22/10/14/21/15/3674980.jpg"
    },
    {
        nome: "Cold Case",
        genero: "Crime / Investigação",
        imagem: "https://media.themoviedb.org/t/p/w500/5dmiNE8UdAqIyjjwZZWsjMhhV0b.jpg"
    },
    {
        nome: "The Mentalist",
        genero: "Crime / Suspense",
        imagem: "https://m.media-amazon.com/images/M/MV5BMTQ5OTgzOTczM15BMl5BanBnXkFtZTcwMDM2OTY4MQ@@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "The Blacklist",
        genero: "Crime / Suspense",
        imagem: "https://veja.abril.com.br/wp-content/uploads/2016/11/s1bl-cartaz1.jpg?quality=70&strip=all"
    },
    {
        nome: "Como Defender um Assassino",
        genero: "Drama / Crime",
        imagem: "https://image.tmdb.org/t/p/original/93L5Z40oYPixQaENCw6HKECThre.jpg"
    },
    {
        nome: "Manhunt: The Unabomber",
        genero: "Crime / Drama",
        imagem: "https://mkt.brasilparalelo.com.br/catalog-import/manhunt-unabomber/dvdThumbnail.jpg"
    },
    {
        nome: "Dahmer: Um Canibal Americano",
        genero: "Crime / Drama",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSiQ3w_RB5H0MHKaFTkqxlIEWOiPCF6LwDnCA&s"
    },
    {
        nome: "The Rookie",
        genero: "Policial / Drama",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9gdZGv8sg1B_p6gFGotfDO2-DCSqb43ba0w&s"
    },
    {
        nome: "The Rookie: Feds",
        genero: "Policial / Drama",
        imagem: "https://m.media-amazon.com/images/M/MV5BNGQyYTc3OGQtZWU5MS00MTgwLWFhYTAtYzZmYjc2N2ZiODk2XkEyXkFqcGc@._V1_QL75_UY281_CR16,0,190,281_.jpg"
    },
    {
        nome: "Rookie Blue",
        genero: "Policial / Drama",
        imagem: "https://m.media-amazon.com/images/M/MV5BYjM2MWU5NGItZWIwOC00NGQwLWJjM2ItOTA1Zjg3OTQxODc2XkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Brooklyn Nine-Nine",
        genero: "Comédia / Policial",
        imagem: "https://image.tmdb.org/t/p/w500/hgRMSOt7a1b8qyQR68vUixJPang.jpg"
    },
    {
        nome: "Castle",
        genero: "Policial / Mistério",
        imagem: "https://m.media-amazon.com/images/M/MV5BMjM2NjU0ODU0NF5BMl5BanBnXkFtZTgwMDAwMzg5NjE@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "NCIS: Investigação Naval",
        genero: "Policial / Investigação",
        imagem: "https://m.media-amazon.com/images/M/MV5BNTcwOWQwNGUtZmI3NC00MmMwLTljOTQtNThlZTc5MmU5YTRmXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "NCIS: Los Angeles",
        genero: "Policial",
        imagem: "https://m.media-amazon.com/images/M/MV5BZmEyMmQ1ZDItODMyNC00MjMzLWIyYjQtNThhOGJiNmY1OGEwXkEyXkFqcGc@._V1_QL75_UX190_CR0,2,190,281_.jpg"
    },
    {
        nome: "NCIS: New Orleans",
        genero: "Policial",
        imagem: "https://m.media-amazon.com/images/M/MV5BMjM3OTk1NTQyNF5BMl5BanBnXkFtZTgwMjU4NDQwMDI@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "NCIS: Hawaii",
        genero: "Policial",
        imagem: "https://m.media-amazon.com/images/I/81UdAOw0pCL._UF1000,1000_QL80_.jpg"
    },
    {
        nome: "NCIS: Sydney",
        genero: "Policial",
        imagem: "https://m.media-amazon.com/images/M/MV5BOTUxYjQ3N2MtMTIzYi00NTIwLWI0YWEtZDFjOWFlMjZlYTQ2XkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "NCIS: Origins",
        genero: "Policial",
        imagem: "https://m.media-amazon.com/images/M/MV5BMjhjNGFiNmYtMjZlZS00OTJjLWE3MjctZjAxYmU2NjNiZTdjXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "NCIS: Tony & Ziva",
        genero: "Policial",
        imagem: "https://br.web.img3.acsta.net/c_310_420/img/34/50/34505ef8ddea2265d513debaa6e555cc.jpg"
    },
    {
        nome: "CSI: Investigação Criminal",
        genero: "Policial / Investigação",
        imagem: "https://br.web.img3.acsta.net/pictures/19/07/02/14/59/5230245.jpg"
    },
    {
        nome: "CSI: Miami",
        genero: "Policial / Investigação",
        imagem: "https://m.media-amazon.com/images/M/MV5BNGQ1NDZjMzQtMmE3OC00NWQ1LWJiOTItZWNkNmZlNWRmMTc5XkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "CSI: NY",
        genero: "Policial / Investigação",
        imagem: "https://m.media-amazon.com/images/I/91x-JcF4BvL._AC_UF894,1000_QL80_.jpg"
    },
    {
        nome: "CSI: Cyber",
        genero: "Policial / Tecnologia",
        imagem: "https://m.media-amazon.com/images/M/MV5BNmNjNTI2MDYtODExMS00NTY3LWE2MTktYjJkZDUyNGFiYjQwXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "CSI: Las Vegas",
        genero: "Policial / Investigação",
        imagem: "https://m.media-amazon.com/images/M/MV5BY2ViMTAyNDMtYjZiOC00YjM1LWI3ODItZDk1ZGE4MzFlMzZjXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Chicago P.D. - Distrito 21",
        genero: "Policial / Drama",
        imagem: "https://www.papodecinema.com.br/wp-content/uploads/2020/11/20201105-chicago-p-d-distrito-21-papo-de-cinema-cartaz-teaser.webp"
    },
    {
        nome: "Chicago Fire: Heróis Contra o Fogo",
        genero: "Drama / Bombeiros",
        imagem: "https://m.media-amazon.com/images/M/MV5BNDVhYTBmYzUtNjU5NC00NjE3LWE5ZWQtZmNkYTIyYmQ3NGU2XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },

    {
        nome: "Chicago Med - Atendimento de Emergência",
        genero: "Drama Médico",
        imagem: "https://m.media-amazon.com/images/M/MV5BYjVkOTIzYjYtZWM5ZC00Mzc2LWE0YTctYjIxMGZiOTQyY2QyXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Law & Order",
        genero: "Policial / Jurídico",
        imagem: "https://br.web.img3.acsta.net/pictures/19/09/10/18/52/3171710.jpg"
    },
    {
        nome: "Law & Order: Unidade de Vítimas Especiais",
        genero: "Policial / Jurídico",
        imagem: "https://image.tmdb.org/t/p/w500/onmSVwYsPMYtO8OjLdjS8FfRNKb.jpg"
    },
    {
        nome: "Law & Order: Crimes Premeditados",
        genero: "Policial / Investigação",
        imagem: "https://media.themoviedb.org/t/p/w500/hrp9o1qI9GLF1Jgfkre89fX02sZ.jpg"
    },
    {
        nome: "Law & Order: Processos Judiciais",
        genero: "Jurídico / Drama",
        imagem: "https://m.media-amazon.com/images/M/MV5BMWZkNzVkNTktMGJhZi00NzY4LTlkMGMtZjllYjY0NGVlYTAxXkEyXkFqcGc@._V1_QL75_UY281_CR1,0,190,281_.jpg"
    },
    {
        nome: "Law & Order: Los Angeles",
        genero: "Policial",
        imagem: "https://m.media-amazon.com/images/M/MV5BNTAzOGI5YmEtOGJhMC00MTc2LThjODgtNjdmODAzZGQwYjg1XkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Law & Order: Crimes Reais",
        genero: "Crime Real",
        imagem: "https://m.media-amazon.com/images/M/MV5BMjQ1NDI2MTA4Nl5BMl5BanBnXkFtZTgwNzUyODkwMzI@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Law & Order: Crime Organizado",
        genero: "Policial / Crime",
        imagem: "https://www.papodecinema.com.br/wp-content/uploads/2021/11/20211124-law-e-order-organized-crime-papo-de-cinema-cartaz-teaser.webp"
    },
    {
        nome: "Law & Order: Reino Unido",
        genero: "Policial",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNphdTgN8d8e0Qc2_cX5B3MmooPles9a9hIQ&s"
    },
    {
        nome: "Law & Order Toronto: Intenção Criminal",
        genero: "Policial",
        imagem: "https://m.media-amazon.com/images/M/MV5BZDM5YjEzMTUtYzA3Mi00ODZjLTg5NzAtOTFkYzE4NzVmNjgwXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Paris Contra o Crime",
        genero: "Policial / Investigação",
        imagem: "https://m.media-amazon.com/images/M/MV5BMTMyMjE2NDM5NV5BMl5BanBnXkFtZTcwMDQ0ODQxNA@@._V1_QL75_UY281_CR5,0,190,281_.jpg"
    },
    {
        nome: "O Incrível Mundo de Gumball",
        genero: "Animação / Comédia",
        imagem: "https://br.web.img3.acsta.net/pictures/23/10/09/19/22/1150330.jpg"
    },
    {
        nome: "O Mundo Maravilhosamente Estranho de Gumball",
        genero: "Animação / Comédia",
        imagem: "https://m.media-amazon.com/images/M/MV5BZmJhMDRmNGUtYTk3Yi00ZmY4LWE4ZTEtYjEyNTZmYjc2ZWY2XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Apenas um Show",
        genero: "Animação / Comédia",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/4/4e/Apenas_um_Show.jpg/revision/latest?cb=20260323222648&path-prefix=pt-br"
    },
    {
        nome: "Apenas um Show: As Fitas Perdidas",
        genero: "Animação / Comédia",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/b/be/Apenasumshowfitasperdidas.png/revision/latest?cb=20260506125609&path-prefix=pt-br"
    },
    {
        nome: "Hora de Aventura",
        genero: "Animação / Fantasia",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/9/98/HoradeAventura.jpg/revision/latest?cb=20220313210152&path-prefix=pt-br"
    },
    {
        nome: "Hora de Aventura: Terras Distantes",
        genero: "Animação / Fantasia",
        imagem: "https://m.media-amazon.com/images/M/MV5BZWU0Njc1MzYtNDAzMC00MGZhLThhYTMtNDllYzUxNTMzOGQ0XkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Hora de Aventura: Fionna e Cake",
        genero: "Animação / Fantasia",
        imagem: "https://m.media-amazon.com/images/I/71gUnoxTN3L._AC_UF1000,1000_QL80_.jpg"
    },
    {
        nome: "Clarêncio, o Otimista",
        genero: "Animação / Comédia",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/1/16/Clar%C3%AAncio%2C_o_Otimista.jpg/revision/latest?cb=20210302183641&path-prefix=pt-br"
    },
    {
        nome: "Steven Universo",
        genero: "Animação / Fantasia",
        imagem: "https://static.wikia.nocookie.net/stevenuniverso/images/5/51/Steven_Universo_-_Imagem_promocional_EUA.jpg/revision/latest?cb=20140311183959&path-prefix=pt-br"
    },
    {
        nome: "Steven Universo: Futuro",
        genero: "Animação / Fantasia",
        imagem: "https://m.media-amazon.com/images/M/MV5BZjBkODlhZGMtZDRiYy00ODdjLThkN2YtMGQ5ZDAwY2Q1ZGVhXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Steven Universo: O Filme",
        genero: "Animação / Aventura",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/8/85/StevenUniverseTheMoviePoster.png"
    },
    {
        nome: "OK K.O.! Vamos Ser Heróis",
        genero: "Animação / Ação",
        imagem: "https://static.wikia.nocookie.net/ok-ko-lets-be-heroes-br/images/7/77/OkKoBanner.jpg/revision/latest?cb=20170616215248&path-prefix=pt-br"
    },
    {
        nome: "Maçã e Cebola",
        genero: "Animação / Comédia",
        imagem: "https://m.media-amazon.com/images/M/MV5BYWY3YWUxOWUtMjhhOS00Y2MwLWJmZTAtZmQxMzIzNTU4MzE3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "O Mundo de Greg",
        genero: "Animação / Aventura",
        imagem: "https://m.media-amazon.com/images/M/MV5BODQxYzRjMWMtYjI3OC00MDQyLWE2ODAtZWE4ZTI0ODE1MTc0XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpgg"
    },
    {
        nome: "O Pequeno Grande Mundo de Jessica",
        genero: "Animação / Infantil",
        imagem: "https://static.wikia.nocookie.net/vozesportuguesas/images/6/63/O_Pequeno_Grande_Mundo_de_Jessica.jpg/revision/latest?cb=20240505202214&path-prefix=pt"
    },
    {
        nome: "Outra Semana no Cartoon",
        genero: "Animação / Comédia",
        imagem: "https://m.media-amazon.com/images/M/MV5BYTg4MjMwMDEtZDI2Yi00NDA0LWI2ZWQtMTgxNTA5NWQ3YWU4XkEyXkFqcGc@._V1_QL75_UX190_CR0,2,190,281_.jpg"
    },
    {
        nome: "ToonTubers",
        genero: "Animação / Comédia",
        imagem: "https://m.media-amazon.com/images/M/MV5BODkzMDAxYTctNzVhMS00NTIzLWJjODItYjdkMjViOWE0YzI1XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "As Meninas Superpoderosas",
        genero: "Animação / Super-heróis",
        imagem: "https://br.web.img2.acsta.net/pictures/15/05/20/17/18/336796.jpg"
    },
    {
        nome: "As Meninas Superpoderosas Z",
        genero: "Anime / Super-heróis",
        imagem: "https://static.wikia.nocookie.net/powerpuff/images/6/65/1474928878zxc03689630zb9.jpg/revision/latest?cb=20110729230104&path-prefix=pt-br"
    },
    {
        nome: "As Meninas Superpoderosas (2016)",
        genero: "Animação / Super-heróis",
        imagem: "https://br.web.img3.acsta.net/pictures/16/04/04/15/10/372857.jpg"
    },
    {
        nome: "Ben 10",
        genero: "Animação / Ação",
        imagem: "https://m.media-amazon.com/images/M/MV5BYWVjODZjNDgtYjk4ZS00OTg5LTg5NDQtZDMxZDQ4ZmM5MGJmXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Ben 10: Força Alienígena",
        genero: "Animação / Ação",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/4/44/Ben_10-_For%C3%A7a_Alien%C3%ADgena.jpg/revision/latest?cb=20230305174231&path-prefix=pt-br"
    },
    {
        nome: "Ben 10: Supremacia Alienígena",
        genero: "Animação / Ação",
        imagem: "https://m.media-amazon.com/images/M/MV5BNWIxMjZmNTQtNzkxZi00NTU5LThhOGYtODEyZGYyNDdkNTQxXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Ben 10: Omniverse",
        genero: "Animação / Ação",
        imagem: "https://m.media-amazon.com/images/M/MV5BYjE1N2EzYzQtMWExOC00N2FjLWEwYjMtNjdlNWUwYzQwMzEyXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Ben 10 (2016)",
        genero: "Animação / Ação",
        imagem: "https://br.web.img3.acsta.net/pictures/17/12/18/12/07/4237086.jpg"
    },
    {
        nome: "Trem Infinito",
        genero: "Animação / Ficção Científica",
        imagem: "https://m.media-amazon.com/images/M/MV5BZGExOTA2MTAtOGEzZi00ZDE4LTlmZDItMzQwMjQ5ZDdlMWM2XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "O Segredo Além do Jardim",
        genero: "Animação / Fantasia",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/a/a5/O_segredo_al%C3%A9m_do_Jardim_capa.jpg/revision/latest?cb=20220828054616&path-prefix=pt-br"
    },
    {
        nome: "O Laboratório de Dexter",
        genero: "Animação / Comédia",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/2/29/Olaboratoriodedexter.png/revision/latest?cb=20250624165105&path-prefix=pt-br"
    },
    {
        nome: "Johnny Bravo",
        genero: "Animação / Comédia",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgYLZLwIl2kAQhKdsNEyuTBgn_XAaSPhlOAA&s"
    },
    {
        nome: "Coragem, o Cão Covarde",
        genero: "Animação / Terror",
        imagem: "https://m.media-amazon.com/images/M/MV5BYTQxODQ0ZjctNDc4OS00ZjlkLTliZGItMTMwMWRmNjE4NzljXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "O Show da Pantera Cor-de-Rosa",
        genero: "Animação / Comédia",
        imagem: "https://m.media-amazon.com/images/M/MV5BOGFkZjA0ZjItOGQ3Yi00NjYwLWJlNTctNzI3ODZiNWExZmQ1XkEyXkFqcGc@._V1_QL75_UX190_CR0,2,190,281_.jpg"
    },
    {
        nome: "A Pantera Cor-de-Rosa e Filhos",
        genero: "Animação / Comédia",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/f/f1/Osfilhosdapanteracorderosa.png/revision/latest?cb=20250624183441&path-prefix=pt-br"
    },
    {
        nome: "A Pantera Cor-de-Rosa",
        genero: "Animação / Comédia",
        imagem: "https://m.media-amazon.com/images/M/MV5BOTk5NTQ5MTYtYmI0YS00MmE4LWE2ODAtMTcxZTYzNGI0ZTc2XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "A Turma da Pantera Cor-de-Rosa",
        genero: "Animação / Comédia",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQggjlIalhXw9RcM9GlTH91TDh7YRj49DhG7w&s"
    },
    {
        nome: "Doki",
        genero: "Infantil / Educativo",
        imagem: "https://m.media-amazon.com/images/M/MV5BNzRkOWU5NjAtODJlOC00YmM4LTg1ZDUtNzg1MWI2MDc4ZTA0XkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Peixonauta",
        genero: "Infantil / Aventura",
        imagem: "https://m.media-amazon.com/images/M/MV5BMjk3MDFjNGUtYTQ2NS00MjUzLThjMGItMGNmY2I2MWQyNmI0XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Pocoyo",
        genero: "Infantil / Comédia",
        imagem: "https://m.media-amazon.com/images/M/MV5BMTUxNzQ3MTI5Ml5BMl5BanBnXkFtZTcwNzcyNTE0MQ@@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Backyardigans",
        genero: "Infantil / Musical",
        imagem: "https://m.media-amazon.com/images/M/MV5BNWM4ZGZiMmYtODQzYy00YjM4LTkyYmYtMDQ1OWZmMmNkMWQzXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Mr. Bean: A Série",
        genero: "Comédia",
        imagem: "https://assets.openmoviemap.com/images/productions/560/104.jpg"
    },
    {
        nome: "Mr. Bean: A Série Animada",
        genero: "Animação / Comédia",
        imagem: "https://m.media-amazon.com/images/M/MV5BZmY5MjE0ZGItY2Q0My00ZWI5LWJmYTEtYWUyMzFkY2FmZDM2XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Monk",
        genero: "Policial / Comédia",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/2/28/Monk_Little_Dog.jpeg"
    },
    {
        nome: "Ursos sem Curso",
        genero: "Animação / Comédia",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/9/9c/Ursossemcurso.png/revision/latest?cb=20260123174347&path-prefix=pt-br"
    },
    {
        nome: "Ursinhos sem Curso",
        genero: "Animação / Comédia",
        imagem: "https://static.wikia.nocookie.net/ursossemcurso/images/4/46/We_Baby_Bears_-_P%C3%B4ster_Oficial.jpg/revision/latest?cb=20211216195051&path-prefix=pt-br"
    },
    {
        nome: "Titio Avô",
        genero: "Animação / Comédia",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/0/0c/Titio_Av%C3%B4.jpg/revision/latest?cb=20241121214911&path-prefix=pt-br"
    },
    {
        nome: "Du, Dudu e Edu",
        genero: "Animação / Comédia",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/c/c0/Du_dudu_e_edu_poster.jpg/revision/latest?cb=20240222040311&path-prefix=pt-br"
    },
    {
        nome: "Samurai Jack",
        genero: "Animação / Ação",
        imagem: "https://m.media-amazon.com/images/M/MV5BNjU4ZmVhZGMtNTU4Yy00YmZhLTlmOGQtNGMwMTcwNTEyZjQ0XkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "As Terríveis Aventuras de Billy e Mandy",
        genero: "Animação / Comédia",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/b/b9/Billy_mandy_poster.jpg/revision/latest?cb=20231024062119&path-prefix=pt-br"
    },
    {
        nome: "ThunderCats",
        genero: "Animação / Aventura",
        imagem: "https://m.media-amazon.com/images/M/MV5BMWNmNTc3MDktNDkyNS00OWY3LThiY2YtYzBlYjYyOTRkZDk5XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "ThunderCats (2011)",
        genero: "Animação / Aventura",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/2/29/Thundercats2011.jpg/revision/latest?cb=20250629200612&path-prefix=pt-br"
    },
    {
        nome: "ThunderCats Roar",
        genero: "Animação / Comédia",
        imagem: "https://www.theconceptartblog.com/wp-content/uploads/2018/05/ThunderCatsRoar_poster.jpg"
    },
    {
        nome: "Os Flintstones",
        genero: "Animação / Comédia",
        imagem: "https://br.web.img3.acsta.net/pictures/15/11/13/21/22/317594.jpg"
    },
    {
        nome: "O Show de Pebbles e Bamm-Bamm",
        genero: "Animação / Comédia",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjM0-cr6dnxNOeXkq5CpaCmb087HPCMUvyhg&s"
    },
    {
        nome: "Novo Show de Fred e Barney",
        genero: "Animação / Comédia",
        imagem: "https://m.media-amazon.com/images/M/MV5BOWIxOTMxZmMtNDY3NC00NzM3LWE3MmEtZGQ4ZTE1ZWIxZmY2XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Os Filhos dos Flintstones",
        genero: "Animação / Comédia",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/0/05/Flintstone_Kids.jpg/revision/latest/scale-to-width/360?cb=20241027151448&path-prefix=pt-br"
    },
    {
        nome: "Popeye, o Marinheiro",
        genero: "Animação / Comédia",
        imagem: "https://br.web.img3.acsta.net/c_310_420/pictures/17/01/04/14/08/572169.jpg"
    },
    {
        nome: "O Novo Show do Popeye",
        genero: "Animação / Comédia",
        imagem: "https://m.media-amazon.com/images/M/MV5BMTMwMDY1MDg4NV5BMl5BanBnXkFtZTcwNDQ5NjYxMQ@@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Peppa Pig",
        genero: "Infantil / Comédia",
        imagem: "https://m.media-amazon.com/images/M/MV5BYmZjZWQ0OTktODdlYy00ZjA1LWJlNzYtNmYwMDc4YzQzZmQwXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Dora, a Aventureira",
        genero: "Infantil / Aventura",
        imagem: "https://m.media-amazon.com/images/M/MV5BZWFiZmM2ZGQtZGE0OC00ZmI4LWI0NzAtM2QzZDg5ODdiYWQ5XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Vai, Diego, Vai!",
        genero: "Infantil / Aventura",
        imagem: "https://m.media-amazon.com/images/M/MV5BYzZjOGE1YTgtMGNjMC00ZTM5LTlhMDQtYmEwN2MzOGZlMWQ2XkEyXkFqcGc@._V1_QL75_UY281_CR11,0,190,281_.jpg"
    },
    {
        nome: "Dora e Seus Amigos: Na Cidade!",
        genero: "Infantil / Aventura",
        imagem: "https://static.wikia.nocookie.net/vozesportuguesas/images/9/97/Dora_e_os_Amigos_na_Cidade.jpg/revision/latest?cb=20230104205358&path-prefix=pt"
    },
    {
        nome: "O Show da Luna!",
        genero: "Infantil / Educativo",
        imagem: "https://bumerangbrinquedos.vteximg.com.br/arquivos/ids/174958/LUNA-M.jpg?v=636756503897500000"
    },
    {
        nome: "A Casa da Coruja",
        genero: "Animação / Fantasia",
        imagem: "https://br.web.img3.acsta.net/pictures/20/04/01/15/56/0725604.jpg"
    },
    {
        nome: "Gravity Falls",
        genero: "Animação / Mistério",
        imagem: "https://m.media-amazon.com/images/M/MV5BMTEzNDc3MDQ2NzNeQTJeQWpwZ15BbWU4MDYzMzUwMDIx._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Cuphead: A Série",
        genero: "Animação / Comédia",
        imagem: "https://br.web.img2.acsta.net/pictures/19/07/12/20/25/4262630.jpg"
    },
    {
        nome: "Bob Esponja: Calça Quadrada",
        genero: "Animação / Comédia",
        imagem: "https://image.tmdb.org/t/p/original/yXrtQINkVRyNmfUQFyVG2LuoTqm.jpg"
    },
    {
        nome: "Kamp Coral: Os Anos de Infância do Bob Esponja",
        genero: "Animação / Comédia",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/4/4a/Kamp_Koral_Bob_Esponja%2C_Primeiros_Anos%21.jpg/revision/latest?cb=20211011031601&path-prefix=pt-br"
    },
    {
        nome: "O Show do Patrick Estrela",
        genero: "Animação / Comédia",
        imagem: "https://m.media-amazon.com/images/M/MV5BMGI0MDBmMzEtNDgwOC00MGQzLTkyM2QtM2Y4MTk0NWI3ZGJmXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Bob Esponja: O Filme",
        genero: "Animação / Comédia",
        imagem: "https://m.media-amazon.com/images/M/MV5BMTg4MDhmMzctOWJhYy00YmZjLWExMmYtYWFlZWI5NTVhMmE5XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Bob Esponja: Um Herói Fora d'Água",
        genero: "Animação / Comédia",
        imagem: "https://br.web.img3.acsta.net/pictures/14/12/19/17/48/225645.jpg"
    },
    {
        nome: "Bob Esponja: O Incrível Resgate",
        genero: "Animação / Comédia",
        imagem: "https://m.media-amazon.com/images/I/91rsIw2BJQL.jpg"
    },
    {
        nome: "Bob Esponja: Em Busca da Calça Quadrada",
        genero: "Animação / Comédia",
        imagem: "https://m.media-amazon.com/images/M/MV5BNDUwYjI0MTEtNzM3MS00YTg0LTkyYzktNDM2MDI1M2JlODgwXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Digital Circus",
        genero: "Animação / Comédia",
        imagem: "https://m.media-amazon.com/images/M/MV5BMTlkY2NjODgtOWI5ZC00MjIzLWFiYjItN2ZiOTU5YzA2ODlmXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Murder Drones",
        genero: "Animação / Ficção Científica",
        imagem: "https://m.media-amazon.com/images/M/MV5BZmIwNDhhMTgtMWIyYS00Yzg0LTlmZjUtYTczNTU5MGVkNjlhXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Os Padrinhos Mágicos",
        genero: "Animação / Comédia",
        imagem: "https://http2.mlstatic.com/D_NQ_NP_717431-MLB110898828798_052026-O.webp"
    },
    {
        nome: "Os Padrinhos Mágicos: Mais Mágicos que Nunca",
        genero: "Comédia / Fantasia",
        imagem: "https://static.wikia.nocookie.net/vozesportuguesas/images/6/6b/Os_Padrinhos_M%C3%A1gicos_Mais_M%C3%A1gicos_Que_Nunca.jpg/revision/latest?cb=20220906115115&path-prefix=pt"
    },
    {
        nome: "Os Padrinhos Mágicos: Um Novo Desejo",
        genero: "Animação / Fantasia",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/8/85/Os_Padrinhos_M%C3%A1gicos_-_Um_Novo_Desejo.jpg/revision/latest?cb=20251217073701&path-prefix=pt-br"
    },
    {
        nome: "Irmão do Jorel",
        genero: "Animação / Comédia",
        imagem: "https://m.media-amazon.com/images/M/MV5BOTBlMDljYzAtZTVkZC00MDg2LTlkNzctZmFmYzQ5YjBkNjAwXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Oswaldo",
        genero: "Animação / Comédia",
        imagem: "https://m.media-amazon.com/images/M/MV5BZjZhNTJhOWQtYmQzOS00OGEwLWJmZWMtMTQyMTA2M2EzYjQwXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Vilanesco",
        genero: "Animação / Comédia",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/c/c6/7ae15dae6c13276f2897a02e0f562023343df1ab_hq.jpg/revision/latest?cb=20250525001402&path-prefix=pt-br"
    },
    {
        nome: "Zoboomafoo",
        genero: "Infantil / Educativo",
        imagem: "https://i.redd.it/fsz5y2juem001.jpg"
    },
    {
        nome: "Patrulha Canina",
        genero: "Infantil / Aventura",
        imagem: "https://br.web.img3.acsta.net/pictures/15/01/29/13/58/550506.jpg"
    },
    {
        nome: "Rubble e Sua Turma",
        genero: "Infantil / Aventura",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/1/11/Rubble_e_Sua_Turma.jpg/revision/latest?cb=20241102165543&path-prefix=pt-br"
    },
    {
        nome: "Phineas e Ferb",
        genero: "Animação / Comédia",
        imagem: "https://m.media-amazon.com/images/M/MV5BMTc1NjcxNzg4MF5BMl5BanBnXkFtZTgwOTMzNzgyMDE@._V1_.jpg"
    },
    {
        nome: "Miraculous: As Aventuras de Ladybug",
        genero: "Animação / Super-heróis",
        imagem: "https://m.media-amazon.com/images/M/MV5BODQ5NGFjZTQtNDkzNy00YWVjLWJiNGMtNTk1YzVmMmQ1YWQwXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "My Little Pony: A Amizade é Mágica",
        genero: "Animação / Fantasia",
        imagem: "https://m.media-amazon.com/images/M/MV5BZjhkNzBmMDAtMTBiNy00NGIxLThlN2EtMTJlZDEzZjIzYWUyXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Monster High",
        genero: "Animação / Fantasia",
        imagem: "https://media.themoviedb.org/t/p/w500/qq9jwjFk8QYz55uy9MiTC1FcfEf.jpg"
    },
    {
        nome: "Monster High (2021)",
        genero: "Animação / Fantasia",
        imagem: "https://br.web.img3.acsta.net/img/f4/f9/f4f90ec19e83b53d6625afe0ca2aecea.jpg"
    },
    {
        nome: "Galinha Pintadinha",
        genero: "Infantil / Musical",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSv1s5vVIiefd6VTFmpsrWFC9m6LvtANMSnnQ&s"
    },
    {
        nome: "Galinha Pintadinha Mini",
        genero: "Infantil / Musical",
        imagem: "https://www.filmeb.com.br/sites/default/files/styles/large/public/cartazes/fdgsgggg_0.jpg?itok=KuWhzRsn"
    },
    {
        nome: "Mundo Bita",
        genero: "Infantil / Educativo",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/d/dd/Mundo_Bita.jpeg"
    },
    {
        nome: "Castelo Rá-Tim-Bum",
        genero: "Infantil / Educativo",
        imagem: "https://m.media-amazon.com/images/M/MV5BZWYyNTMyZDUtN2JiZi00ZmE1LWI0ZGItYTllMzJlOTY1MTkzXkEyXkFqcGc@._V1_QL75_UX190_CR0,2,190,281_.jpg"
    },
    {
        nome: "Ilha Rá-Tim-Bum",
        genero: "Infantil / Aventura",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/8/88/Ilha_R%C3%A1-Tim-Bum_logo.jpg"
    },
    {
        nome: "Drama Total",
        genero: "Animação / Comédia",
        imagem: "https://m.media-amazon.com/images/I/81GHH3QQKSL._AC_UF894,1000_QL80_.jpg"
    },
    {
        nome: "Drama Total Apresenta: A Corrida Ridícula",
        genero: "Animação / Comédia",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGVGGrk9-vkwC8nZ79VTSKHoPLmeLsL0B95Q&s"
    },
    {
        nome: "Drama Total: Kids",
        genero: "Animação / Comédia",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/5/53/Dramatotalkids.png/revision/latest?cb=20250624175845&path-prefix=pt-br"
    },
    {
        nome: "Corrida Maluca",
        genero: "Animação / Comédia",
        imagem: "https://br.web.img3.acsta.net/c_310_420/pictures/17/01/05/14/10/500879.jpg"
    },
    {
        nome: "Corrida Maluca (2017)",
        genero: "Animação / Comédia",
        imagem: "https://m.media-amazon.com/images/M/MV5BYzNlNGU0MmEtMjRkNy00ZjQ3LTg1YjYtNjcxNjI2ZDEzYjY4XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "O Show do Pica-Pau",
        genero: "Animação / Comédia",
        imagem: "https://m.media-amazon.com/images/M/MV5BZjA2NTU5ZDQtNTNjMS00ZDgxLWE3MzUtZGViNjc2YTZhOTY5XkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "O Novo Show do Pica-Pau",
        genero: "Animação / Comédia",
        imagem: "https://preview.redd.it/the-new-woody-woodpecker-show-1999-2002-v0-kbrf62cy299e1.jpeg?auto=webp&s=5e13dfebe82946065eca13fd918e4961a4802535"
    },
    {
        nome: "Pica-Pau (2018)",
        genero: "Animação / Comédia",
        imagem: "https://m.media-amazon.com/images/M/MV5BMmRjYmJmN2QtMTNiMS00MGRkLTg0NWItMGMyNGE5ODE4ZjkyXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Garfield e Seus Amigos",
        genero: "Animação / Comédia",
        imagem: "https://m.media-amazon.com/images/I/91A6pZKv5CL._AC_UF1000,1000_QL80_.jpg"
    },
    {
        nome: "O Show do Garfield",
        genero: "Animação / Comédia",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/a/a0/GarfieldShow.jpg/revision/latest?cb=20210928132331&path-prefix=pt-br"
    },
    {
        nome: "Garfield Originals",
        genero: "Animação / Comédia",
        imagem: "https://upload.wikimedia.org/wikipedia/en/3/32/Garfield_Originals.jpg"
    },
    {
        nome: "Balão Mágico",
        genero: "Infantil / Musical",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/6/66/Balao_magico_LP_1984.jpg"
    },
    {
        nome: "A Superfantástica História do Balão Mágico",
        genero: "Documentário",
        imagem: "https://m.media-amazon.com/images/M/MV5BNzVmZjc3NzktNmUxNy00ZjM0LTk0YmQtZjY2Zjg5OTIwN2QxXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Doug",
        genero: "Animação / Comédia",
        imagem: "https://m.media-amazon.com/images/M/MV5BYmNiMmU1ZmUtZWZlNS00MzcwLWE4MmEtOTUwZjUwMzQ2MzgyXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Caillou",
        genero: "Infantil / Educativo",
        imagem: "https://m.media-amazon.com/images/M/MV5BMjgyM2MzYmYtMjYxNy00NTAyLWEwMGItYzViZGZlOGU0YzQwXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "LazyTown",
        genero: "Infantil / Musical",
        imagem: "https://m.media-amazon.com/images/M/MV5BM2MwMTg3ZjAtZWY2YS00MWYwLWExYmQtNGZiYjcyOWNmZDJhXkEyXkFqcGc@._V1_QL75_UX190_CR0,2,190,281_.jpg"
    },
    {
        nome: "Oddbods",
        genero: "Infantil / Comédia",
        imagem: "https://m.media-amazon.com/images/M/MV5BMWZiZjc4YzktMWExMC00OTA2LWEwMDctOWM1MjI1NWE3MWJmXkEyXkFqcGc@._V1_QL75_UX190_CR0,2,190,281_.jpg"
    },
    {
        nome: "Minibods",
        genero: "Infantil / Comédia",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXf1gHp3BnpDSMWo_sm8byQ9y5Fy_zAG_D1Q&s"
    },
    {
        nome: "Inspetor Bugiganga",
        genero: "Animação / Aventura",
        imagem: "https://m.media-amazon.com/images/M/MV5BZjA4ZmI0MWEtMmFjNi00NDExLTk3ZDMtMTllMTRlYTk0OGRhXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Inspetor Bugiganga (2015)",
        genero: "Animação / Aventura",
        imagem: "https://m.media-amazon.com/images/M/MV5BZDlmZTYyZGQtZjc3NC00ZDZkLTk1MmQtYjY3ZmEyNzI2ZmQxXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Thomas e Seus Amigos",
        genero: "Infantil / Aventura",
        imagem: "https://br.web.img3.acsta.net/pictures/15/07/07/09/40/549465.jpg"
    },
    {
        nome: "Thomas e Seus Amigos: Trens a Todo Vapor",
        genero: "Infantil / Aventura",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/1/17/Thomas_%26_Friends_All_Engines_Go_poster.jpg"
    },
    {
        nome: "George, o Curioso",
        genero: "Infantil / Aventura",
        imagem: "https://http2.mlstatic.com/D_NQ_NP_678534-MLU70445017497_072023-O.webp"
    },
    {
        nome: "Looney Tunes Cartoons",
        genero: "Animação / Comédia",
        imagem: "https://m.media-amazon.com/images/M/MV5BMTJlMzc1M2ItMDk2ZS00MjU5LWIwMjUtMzM0NzhhMThiNTYzXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "New Looney Tunes",
        genero: "Animação / Comédia",
        imagem: "https://m.media-amazon.com/images/M/MV5BNzYwMzNhYzgtNzlhNS00YzM0LTg2NzUtM2ZhYTlmZGRiZTVlXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "O Show dos Looney Tunes",
        genero: "Animação / Comédia",
        imagem: "https://m.media-amazon.com/images/M/MV5BMzZkM2Q3NmUtYzNjNy00MzU0LTg2NjgtNTUxMTExN2FkMjBkXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Baby Looney Tunes",
        genero: "Animação / Infantil",
        imagem: "https://m.media-amazon.com/images/M/MV5BYmE1ZWZjNzItNjQ3Ni00ODhlLThkZTgtZGViMTU4MzdhMGE3XkEyXkFqcGc@._V1_QL75_UX190_CR0,2,190,281_.jpg"
    },
    {
        nome: "Duck Dodgers",
        genero: "Animação / Ficção Científica",
        imagem: "https://m.media-amazon.com/images/M/MV5BOGRkZmNiZDgtM2VjNC00NmYwLWJlM2MtNzg3NzAzZjk2MWU0XkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Tiny Toon Adventures",
        genero: "Animação / Comédia",
        imagem: "https://m.media-amazon.com/images/M/MV5BZDI1MjY3NjctM2QyMi00YjUxLWI5ZDgtYThiOGFkMGNiMTZmXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "O Show do Gaguinho",
        genero: "Animação / Comédia",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbR6ryt4eAsop0zWOY0kzSIqmxhYvVsb7u0w&s"
    },
    {
        nome: "O Show do Papa-Léguas",
        genero: "Animação / Comédia",
        imagem: "https://m.media-amazon.com/images/M/MV5BYTRkMWJiZDgtOTAyOS00YjcyLWI5YjktNDhlMGExMTRjYWY4XkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Kung Fu Panda",
        genero: "Animação / Comédia",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/thumb/7/76/Kungfupanda.jpg/250px-Kungfupanda.jpg"
    },
    {
        nome: "Kung Fu Panda 2",
        genero: "Animação / Comédia",
        imagem: "https://play-lh.googleusercontent.com/hF9EtcRBa6Siedg__MExJkC07vN4MhIY49J6fmJQOM4enSZKp1sCf3gCQoz9TokXVaovGg"
    },
    {
        nome: "Kung Fu Panda 3",
        genero: "Animação / Comédia",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/thumb/d/d6/Kung_Fu_Panda_3.jpg/250px-Kung_Fu_Panda_3.jpg"
    },
    {
        nome: "Kung Fu Panda 4",
        genero: "Animação / Comédia",
        imagem: "https://m.media-amazon.com/images/M/MV5BZGI1N2IxN2ItZWJmNC00ZDZjLWJlYzQtNTZhNzYzM2MwMDNhXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Kung Fu Panda: O Segredo dos Cinco Furiosos",
        genero: "Animação / Curta",
        imagem: "https://media.fstatic.com/3oj9q6Us2R0b5Zq2E3d5KQh_rVs=/600x889/smart/filters:format(webp)/media/movies/covers/2011/07/df7d0fd3f557ceed21c04c47220674e1.jpg"
    },
    {
        nome: "Kung Fu Panda: O Segredo dos Mestres",
        genero: "Animação / Curta",
        imagem: "https://m.media-amazon.com/images/M/MV5BNWYyNTdmNmUtY2Q5Yy00ZmUwLWJkZTYtNDIzZjE4OTA2Y2MyXkEyXkFqcGc@._V1_QL75_UY281_CR6,0,190,281_.jpg"
    },
    {
        nome: "Kung Fu Panda: O Segredo do Pergaminho",
        genero: "Animação / Curta",
        imagem: "https://static.wikia.nocookie.net/vozesportuguesas/images/f/fb/Os_segredos_do_pregaminho_capa.jpg/revision/latest?cb=20250314154842&path-prefix=pt"
    },
    {
        nome: "Kung Fu Panda: Lendas do Dragão Guerreiro",
        genero: "Animação / Ação",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/2/29/Kungfupandalendas.png/revision/latest?cb=20250624171355&path-prefix=pt-br"
    },
    {
        nome: "Kung Fu Panda: As Patas do Destino",
        genero: "Animação / Aventura",
        imagem: "https://media.themoviedb.org/t/p/w500/6PGrPcZf5wWEp8yMimsvEqv2vcd.jpg"
    },
    {
        nome: "Kung Fu Panda: O Cavaleiro Dragão",
        genero: "Animação / Aventura",
        imagem: "https://br.web.img2.acsta.net/pictures/22/07/06/22/58/3940692.jpg"
    },
    {
        nome: "Como Treinar Seu Dragão",
        genero: "Animação / Aventura",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/e/ed/How_to_Train_Your_Dragon_%28filme_de_2010%29.jpg"
    },
    {
        nome: "Como Treinar Seu Dragão 2",
        genero: "Animação / Aventura",
        imagem: "https://play-lh.googleusercontent.com/1r9pjEP2W5IEBNZ54m5ppGlpj-YE7quFCHMNtHsYJtiPTnU2uSMguEk6Dm59EdsCL7Th=w240-h480-rw"
    },
    {
        nome: "Como Treinar Seu Dragão 3: O Mundo Oculto",
        genero: "Animação / Aventura",
        imagem: "https://play-lh.googleusercontent.com/W8DR-RL0aRUJjFlvViEkk9pmzaa-iZFlQpmPO1Hm0-10Q0mzLHspjoBH64PD3l0eGwbo"
    },
    {
        nome: "Como Treinar Seu Dragão (2025)",
        genero: "Aventura / Fantasia",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqCRp4Bdh5Yvn6ZSWh0GJHljmIT4jQblIPTQ&s"
    },
    {
        nome: "Dragões: Pilotos de Berk",
        genero: "Animação / Fantasia",
        imagem: "https://m.media-amazon.com/images/M/MV5BMTdmZmQ1NjgtZmVhYS00ZDc5LThhYjQtMzY4ZWEzYmU2MGU3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Dragões: Corrida Até o Limite",
        genero: "Animação / Fantasia",
        imagem: "https://m.media-amazon.com/images/M/MV5BZTVkNzUyMGYtNjAyMy00YTlmLWE1YjUtYzhlMjZiNjYwOTVhXkEyXkFqcGc@._V1_QL75_UX190_CR0,4,190,281_.jpg"
    },
    {
        nome: "Dragões: Os Nove Reinos",
        genero: "Animação / Fantasia",
        imagem: "https://images.justwatch.com/poster/305700706/s332/temporada-5.jpg"
    },
    {
        nome: "As Tartarugas Ninjas (1990)",
        genero: "Ação / Aventura",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/0/05/AsTartarugasNinja.1990.Poster.jpg/revision/latest?cb=20250202142454&path-prefix=pt-br"
    },
    {
        nome: "As Tartarugas Ninjas II",
        genero: "Ação / Aventura",
        imagem: "https://m.media-amazon.com/images/M/MV5BN2JhMzU4MzMtMjJmOC00YTYzLTk4OGYtYmY4NTEzNTMxYTIwXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "As Tartarugas Ninjas III",
        genero: "Ação / Aventura",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4PDvcJX17_VM3wzIWfgRHXpK0SlWEHNuayA&s"
    },
    {
        nome: "As Tartarugas Ninjas - O Retorno",
        genero: "Animação / Aventura",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSe8O3DezGqj-F_6e3P4ZpIgnl_vGVsXJRFbg&s"
    },
    {
        nome: "As Tartarugas Ninjas (2014)",
        genero: "Ação / Aventura",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/7/7b/TMNT2014.jpg/revision/latest?cb=20250820031631&path-prefix=pt-br"
    },
    {
        nome: "As Tartarugas Ninjas: Fora das Sombras",
        genero: "Ação / Aventura",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/a/af/Filme_5501.jpg/revision/latest?cb=20250820160939&path-prefix=pt-br"
    },
    {
        nome: "As Tartarugas Ninjas: Caos Mutante",
        genero: "Animação / Aventura",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/e518968fe935c67cb431fa121ba9569c516d7fdd615158b64853908cae0ee8fa.jpg"
    },
    {
        nome: "As Tartarugas Ninja",
        genero: "Animação / Ação",
        imagem: "https://m.media-amazon.com/images/M/MV5BNmMyNDFlYjctMzAxOC00NTIxLTlhMWItMGRkZDI4MGFjZDM2XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Tartarugas Ninja: A Próxima Mutação",
        genero: "Ação / Aventura",
        imagem: "https://m.media-amazon.com/images/M/MV5BNzY5ZWI5ZjktMDlmMC00NjkwLWI4ODEtNTJlOTBlOWEzOTNjXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "As Tartarugas Ninja (2003)",
        genero: "Animação / Ação",
        imagem: "https://m.media-amazon.com/images/M/MV5BODlkODE1MjgtNzk5My00M2FiLWJkZjAtMzBmNjIyMGM1MTY5XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "As Tartarugas Ninja (2012)",
        genero: "Animação / Ação",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/1/19/Tartarugasninjas2012.png/revision/latest?cb=20250624174329&path-prefix=pt-br"
    },
    {
        nome: "O Despertar das Tartarugas Ninja",
        genero: "Animação / Ação",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/1/16/O_Despertar_das_Tartarugas_Ninja.jpg/revision/latest?cb=20220812022156&path-prefix=pt-br"
    },
    {
        nome: "Turma da Mônica (Série Clássica)",
        genero: "Animação / Infantil",
        imagem: "https://m.media-amazon.com/images/M/MV5BNmYyY2VkMzAtMGY2Ni00NjQwLTk0YzItOWIyNThiOGFhYTAxXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Mônica Toy",
        genero: "Animação / Comédia",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7GdfWI_Q_64RDhsEuBQp9k13k5COhKD0Ong&s"
    },
    {
        nome: "Vamos Brincar com a Turma da Mônica",
        genero: "Infantil / Educativo",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/b/b8/Vamos_Brincar_com_a_Turma_da_M%C3%B4nica.jpg"
    },
    {
        nome: "Astronauta",
        genero: "Ficção Científica",
        imagem: "https://m.media-amazon.com/images/M/MV5BYmQ2Y2NlMzAtMWEzYS00MjU2LWIyMTctNDcyNmI5YmMxYjU5XkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Turma da Mônica - A Série",
        genero: "Comédia / Família",
        imagem: "https://br.web.img3.acsta.net/pictures/22/07/21/15/36/3173656.jpg"
    },
    {
        nome: "Turma da Mônica - Origens",
        genero: "Aventura / Família",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/2/21/Turma_da_M%C3%B4nica_-_Origens.jpg"
    },
    {
        nome: "Franjinha e Milena: Em Busca da Ciência",
        genero: "Infantil / Educativo",
        imagem: "https://bionicafilmes.com.br/wp-content/uploads/2024/04/FEM_Cartaz.jpg"
    },
    {
        nome: "He-Man e os Mestres do Universo",
        genero: "Animação / Fantasia",
        imagem: "https://m.media-amazon.com/images/M/MV5BYzAxYzg1YmUtMzJkOS00NGEyLTkyM2MtNTk1NzE4MTQ1MDUwXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "As Novas Aventuras de He-Man",
        genero: "Animação / Ficção Científica",
        imagem: "https://m.media-amazon.com/images/I/61VvuGC294L._AC_UF894,1000_QL80_.jpg"
    },
    {
        nome: "He-Man e os Mestres do Universo (2002)",
        genero: "Animação / Fantasia",
        imagem: "https://m.media-amazon.com/images/M/MV5BOTc0MWRhNjctNDhiOC00YWY0LTllMzUtOTI3MTc1ZmYwNjc1XkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Mestres do Universo: Salvando Eternia",
        genero: "Animação / Fantasia",
        imagem: "https://cinepop.com.br/wp-content/uploads/2021/07/mestres-do-universo.jpg"
    },
    {
        nome: "He-Man e os Mestres do Universo (2021)",
        genero: "Animação / Fantasia",
        imagem: "https://m.media-amazon.com/images/M/MV5BZWQ3MGMzOTQtOGE3Ny00ODQ4LTgyZjUtODJiYzAyNDgwMThkXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "She-Ra: A Princesa do Poder",
        genero: "Animação / Fantasia",
        imagem: "https://m.media-amazon.com/images/M/MV5BYmY5MTE1NmEtNmViYS00ODIzLTk4OTEtYzVhZGZlNmE0ZWNjXkEyXkFqcGc@._V1_QL75_UY281_CR14,0,190,281_.jpg"
    },
    {
        nome: "She-Ra e as Princesas do Poder",
        genero: "Animação / Fantasia",
        imagem: "https://m.media-amazon.com/images/M/MV5BMjI3MTI2NzY0M15BMl5BanBnXkFtZTgwNDY3MjA1NjM@._V1_FMjpg_UX1000_.jpg"
    },


    {
        nome: "Barbie: A Vida na Casa dos Sonhos",
        genero: "Animação / Comédia",
        imagem: "https://preview.redd.it/what-do-you-think-of-barbie-life-in-the-dream-house-v0-7oll91dh5hcf1.jpeg?width=640&crop=smart&auto=webp&s=85ccd2d9507ddee57ff9bcd36f17010ef4c70f17"
    },
    {
        nome: "Barbie Vlogs",
        genero: "Animação / Família",
        imagem: "https://m.media-amazon.com/images/M/MV5BOGI5MWUxMzgtZDY3Mi00YTJiLWEwYjUtZTUzOTU0NWU5NWZhXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Barbie: Dreamtopia",
        genero: "Animação / Fantasia",
        imagem: "https://m.media-amazon.com/images/S/pv-target-images/ff95d52a4b87e496ad27033660ece8769b1a3f917309bf780d17630e3d361d2b.jpg"
    },
    {
        nome: "Barbie: É Preciso Dois",
        genero: "Animação / Comédia",
        imagem: "https://m.media-amazon.com/images/M/MV5BZjI2MzRmMWEtNWRmNS00YjM1LTk3YzQtN2I0OTMwZTI3N2RkXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Barbie: Um Toque de Magia",
        genero: "Animação / Fantasia",
        imagem: "https://m.media-amazon.com/images/M/MV5BNDYzMWFhNzAtYTExOS00YzdkLTk4N2UtNjA5YWQ4YzgwOTZlXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "O Clube das Winx",
        genero: "Animação / Fantasia",
        imagem: "https://static.wikia.nocookie.net/oclubedaswinx/images/f/f3/1.jpg/revision/latest?cb=20220515210453&path-prefix=pt-br"
    },
    {
        nome: "O Mundo das Winx",
        genero: "Animação / Fantasia",
        imagem: "https://static.wikia.nocookie.net/vozesportuguesas/images/e/eb/O_Mundo_das_inx.PNG/revision/latest?cb=20200922145213&path-prefix=pt"
    },
    {
        nome: "Pop Pixie",
        genero: "Animação / Fantasia",
        imagem: "https://m.media-amazon.com/images/M/MV5BZTg1ZjgyYjEtNTE1Yi00MDY5LWEwOWEtYWU3MDEzYzQyYTNiXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Winx Club: A Magia Está de Volta",
        genero: "Animação / Fantasia",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/5/5f/Winx_-_Reboot_2025.jpg/revision/latest?cb=20250817230024&path-prefix=pt-br"
    },
    {
        nome: "Fate: A Saga Winx",
        genero: "Fantasia / Drama",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSo_0LCAsbjOf2TXtRPNNtfgIkbhQvSHMZVIw&s"
    },
    {
        nome: "Scooby-Doo, Cadê Você?",
        genero: "Animação / Mistério",
        imagem: "https://m.media-amazon.com/images/M/MV5BZWY2YWM1NzItMTM4OC00OWExLTkxZGItNzNmYzI4MmFiYjVmXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Os Novos Filmes do Scooby-Doo",
        genero: "Animação / Mistério",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/9/93/Osnovosfilmesdoscoobydoo.png/revision/latest?cb=20250624183049&path-prefix=pt-br"
    },
    {
        nome: "O Show do Scooby-Doo",
        genero: "Animação / Mistério",
        imagem: "https://m.media-amazon.com/images/M/MV5BNjA5OTc3NzktY2RmOS00NGRhLWE1MDctZmQyZjkwZjRkY2EwXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Ho-Ho Límpicos",
        genero: "Animação / Esporte",
        imagem: "https://m.media-amazon.com/images/M/MV5BNjA1ZTI1MGEtNDFiNi00MTE0LWI4ZmItYWU1YTM4MzY1MjI1XkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Scooby-Doo e Scooby-Loo",
        genero: "Animação / Mistério",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/f/f3/Scooby-Doo_e_Scooby-Loo.jpg/revision/latest?cb=20221205130619&path-prefix=pt-br"
    },
    {
        nome: "O Novo Show do Scooby-Doo e Scooby-Loo",
        genero: "Animação / Mistério",
        imagem: "https://m.media-amazon.com/images/M/MV5BNjk1N2VjNjYtYjkwYi00MDNkLTk0MTgtN2ZlZmYxZTRiMDkxXkEyXkFqcGc@._V1_QL75_UX190_CR0,2,190,281_.jpg"
    },
    {
        nome: "Os 13 Fantasmas de Scooby-Doo",
        genero: "Animação / Terror",
        imagem: "https://preview.redd.it/how-did-anyone-felt-about-the-13-ghosts-of-scooby-doo-it-v0-6u4e37qxoyod1.jpeg?width=640&crop=smart&auto=webp&s=b18b3b80bacd72c409c8e399206ec027537d73ea"
    },
    {
        nome: "O Pequeno Scooby-Doo",
        genero: "Animação / Comédia",
        imagem: "https://m.media-amazon.com/images/M/MV5BNmNmYmIxYWYtY2IyYy00ZGQwLThhNzEtMGZhMzc4ZDEwMmU3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "O Que Há de Novo, Scooby-Doo?",
        genero: "Animação / Mistério",
        imagem: "https://m.media-amazon.com/images/M/MV5BMTIwN2U2OTctMTcxMi00NjllLWE5ZjktZmFiNzAxOWM3YWEwXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Salsicha e Scooby-Doo Atrás das Pistas",
        genero: "Animação / Mistério",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/a/a5/Salsichaescoobyatrasdaspistas.png/revision/latest?cb=20250624183853&path-prefix=pt-br"
    },
    {
        nome: "Scooby-Doo! Mistério S/A",
        genero: "Animação / Mistério",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/5/5a/Scoobydoomisteriosa.png/revision/latest/scale-to-width-down/1200?cb=20250624183724&path-prefix=pt-br"
    },
    {
        nome: "Que Legal, Scooby-Doo!",
        genero: "Animação / Comédia",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/d/d3/Quelegalscoobydoo.png/revision/latest?cb=20250624183605&path-prefix=pt-br"
    },
    {
        nome: "Scooby-Doo e Convidados",
        genero: "Animação / Mistério",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/8/8b/Scoobyeconvidados.png/revision/latest?cb=20260601170034&path-prefix=pt-br"
    },
    {
        nome: "Tom e Jerry",
        genero: "Animação / Comédia",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/1/1f/Tom%26Jerry.jpg/revision/latest?cb=20220901214826&path-prefix=pt-br"
    },
    {
        nome: "O Novo Festival Tom e Jerry",
        genero: "Animação / Comédia",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/a/a8/Thetomandjerryshow.png/revision/latest/scale-to-width/360?cb=20250624184809&path-prefix=pt-br"
    },
    {
        nome: "As Aventuras dos Filhos de Tom e Jerry",
        genero: "Animação / Infantil",
        imagem: "https://m.media-amazon.com/images/M/MV5BMmE5OTc2MTAtZTdhZi00ODQ5LThhOGMtMjVlMWQyODI2ZWRlXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "As Aventuras de Tom e Jerry",
        genero: "Animação / Comédia",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/d/dd/Asaventurasdetomejerry.png/revision/latest?cb=20250624170539&path-prefix=pt-br"
    },
    {
        nome: "O Show de Tom e Jerry",
        genero: "Animação / Comédia",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/3/3a/TomAndJerry2014.jpg/revision/latest?cb=20231204180303&path-prefix=pt-br"
    },
    {
        nome: "Tom e Jerry em Nova Iorque",
        genero: "Animação / Comédia",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/5/57/Tom_%26_Jerry_em_Nova_Iorque.jpg/revision/latest/scale-to-width/360?cb=20240204141905&path-prefix=pt-br"
    },
    {
        nome: "Trato Feito",
        genero: "Reality Show",
        imagem: "https://m.media-amazon.com/images/M/MV5BNGE1MDMwNTMtNGY2NS00ZmY3LTgzYWQtOWViNmJjNDhjOWE0XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Quem Dá Mais?",
        genero: "Reality Show",
        imagem: "https://m.media-amazon.com/images/M/MV5BYTIwZmQ0OTEtZDhjZi00MTlmLWJlN2ItZDZlYjgwYTdiMDNiXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Joias Sobre Rodas",
        genero: "Automobilismo / Reality",
        imagem: "https://m.media-amazon.com/images/M/MV5BMjFkZTQxN2YtNmUxMy00MWMxLTlkYWMtMWFkYjJhZDNmOGQ0XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Desafio Sob Fogo",
        genero: "Competição",
        imagem: "https://images.justwatch.com/poster/306883313/s718/temporada-1.jpg"
    },
    {
        nome: "Desafio Sob Fogo: Brasil",
        genero: "Competição",
        imagem: "https://static.wixstatic.com/media/3cf42a_7c224892477646728100a1b4230fde4a~mv2.jpg/v1/fill/w_568,h_580,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/3cf42a_7c224892477646728100a1b4230fde4a~mv2.jpg"
    },
    {
        nome: "Alienígenas do Passado",
        genero: "Documentário",
        imagem: "https://m.media-amazon.com/images/M/MV5BNTQ4NTFiNjItYzI1My00NDBhLTg2ODQtZDE1ZWJmMTA4ZGE3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Largados e Pelados",
        genero: "Sobrevivência",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqNGNevoNSksjEkD-yAEUR4jSbgHJC7lwxlg&s"
    },
    {
        nome: "Largados e Pelados: A Tribo",
        genero: "Sobrevivência",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUsPRHffvefnq8ShlmIo1AsYtWVYqm0SF7vA&s"
    },
    {
        nome: "Largados e Pelados: A Competição",
        genero: "Sobrevivência",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSB_XNJ7wHHAqtmonaue3-jTuibTw6tYmhJQw&s"
    },
    {
        nome: "Largados e Pelados: Brasil",
        genero: "Sobrevivência",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCGQbSrWa77MXwz5J5IZXzoiTe_6xil_iX_g&s"
    },
    {
        nome: "Mundo Visto de Cima",
        genero: "Documentário",
        imagem: "https://s2-globo-play.glbimg.com/jpd2YSDKOFIEX_y1zIm25C_9WFQ=/362x536/https://s2-globo-play.glbimg.com/6PVI58UoA3nwXSUfrdgKwSnXPwE=/https://s2.glbimg.com/_G1jzl3XqDR0MCP7aauVsNB3V0Q=/i.s3.glbimg.com/v1/AUTH_c3c606ff68e7478091d1ca496f9c5625/internal_photos/bs/2020/A/I/r9ZXUHTtaByIBM8p6yBQ/2020-mundo-visto-cima-poster.jpg"
    },
    {
        nome: "Brasil Visto de Cima",
        genero: "Documentário",
        imagem: "https://m.media-amazon.com/images/M/MV5BYmMzYjk0NTktZmU4MS00OTBiLTkwNGUtMDc1MTUxOGY0MzllXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "MasterChef Brasil",
        genero: "Culinária / Reality",
        imagem: "https://m.media-amazon.com/images/M/MV5BYzk2YTE3ZWEtMTMzYy00ZGY0LWI5ZDAtNjVmYmJlMGUyOGMxXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Duelo com Bobby Flay",
        genero: "Culinária",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyaFptbiFdZ48yR_U1dD2x7qqzs9ujSiSg6w&s"
    },
    {
        nome: "Bar Rescue",
        genero: "Reality Show",
        imagem: "https://m.media-amazon.com/images/M/MV5BNTFlMTJjMDAtNjY1MS00NjMxLTg1ZjgtYTIwODIzNTNhODdlXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "SOS Restaurante",
        genero: "Culinária / Reality",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSazk86-eI_hfTcUJHsFAr15AJqnqCGa-fywA&s"
    },
    {
        nome: "À Prova de Tudo",
        genero: "Sobrevivência",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/f/f6/Prova_de_Tudo.jpg/revision/latest?cb=20251105150814&path-prefix=pt-br"
    },
    {
        nome: "Desafio em Dose Dupla",
        genero: "Sobrevivência",
        imagem: "https://media.fstatic.com/TmstZJWS7M7CEhu4WdCiwa-mA7c=/350x525/smart/filters:format(webp)/media/movies/covers/2019/03/season1_KAkzkFy.png"
    },
    {
        nome: "Desafio em Dose Dupla Brasil",
        genero: "Sobrevivência",
        imagem: "https://m.media-amazon.com/images/M/MV5BMjg4OGUwYmQtOWQ0OS00MjAzLWE5OGItNmM4MmMzNjI3MzMxXkEyXkFqcGc@._V1_.jpg"
    },
    {
        nome: "Pantanal",
        genero: "Novela / Drama",
        imagem: "https://m.media-amazon.com/images/M/MV5BZjU1OWUxMzAtNDc2Yi00YTFjLThkYzUtZmRmNjY5ZmRjYTFiXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        nome: "Aeroporto: Área Restrita",
        genero: "Documentário",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrQRukcYDbNZC1K0xqsRTnE3HGuF8P-0lm7Q&s"
    },
    {
        nome: "Operação Fronteira Brasil",
        genero: "Documentário",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQJwm8a6QONGgEqEyHrUlNRwtpBE-Fr75cGQ&s"
    },
    {
        nome: "Corridas Proibidas",
        genero: "Automobilismo / Reality",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4CJeWfTnve-bhq9tp0Wjp_S_S0ccm801tQA&s"
    },
];