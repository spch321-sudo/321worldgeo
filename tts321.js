/* 321教會歷史 · 朗讀核心（TTS321 v1.4.0 ＋ REF321 ＋ SAY321 ＋ PRON321 ＋ BOOKS321）
   由 321羅馬書講義的 TTS321CORE 與 PRON321 區段原樣抽出（ES5，無相依），不手改；要修就修核心再同步。 */
/* ============================================================================
 * 321 App Core — 聖經書卷表  books.js
 *
 * 這一份是 mk_books.py 從 books.tc.json 機械產生的，**不要手改**。
 * 要加簡稱就加在 books.tc.json，再重跑 mk_books.py。
 *
 * 簡體表由繁體表經 ICU Traditional-Simplified 鏡射而來，不是手寫——
 * 手寫一份 66 卷的表，漏掉是遲早的事，而且是靜默失效。
 * ==========================================================================*/

var BOOKS321 = {"tc":[{"n":1,"t":"創世記","a":["創","創世紀"],"c":50,"u":"章"},{"n":2,"t":"出埃及記","a":["出"],"c":40,"u":"章"},{"n":3,"t":"利未記","a":["利"],"c":27,"u":"章"},{"n":4,"t":"民數記","a":["民"],"c":36,"u":"章"},{"n":5,"t":"申命記","a":["申"],"c":34,"u":"章"},{"n":6,"t":"約書亞記","a":["書","約書亞"],"c":24,"u":"章"},{"n":7,"t":"士師記","a":["士"],"c":21,"u":"章"},{"n":8,"t":"路得記","a":["得"],"c":4,"u":"章"},{"n":9,"t":"撒母耳記上","a":["撒上","撒母耳上","撒母耳記上卷"],"c":31,"u":"章"},{"n":10,"t":"撒母耳記下","a":["撒下","撒母耳下"],"c":24,"u":"章"},{"n":11,"t":"列王紀上","a":["王上","列王記上","列王紀上卷"],"c":22,"u":"章"},{"n":12,"t":"列王紀下","a":["王下","列王記下"],"c":25,"u":"章"},{"n":13,"t":"歷代志上","a":["代上","歷代上"],"c":29,"u":"章"},{"n":14,"t":"歷代志下","a":["代下","歷代下"],"c":36,"u":"章"},{"n":15,"t":"以斯拉記","a":["拉","以斯拉"],"c":10,"u":"章"},{"n":16,"t":"尼希米記","a":["尼","尼希米"],"c":13,"u":"章"},{"n":17,"t":"以斯帖記","a":["斯","以斯帖"],"c":10,"u":"章"},{"n":18,"t":"約伯記","a":["伯","約伯"],"c":42,"u":"章"},{"n":19,"t":"詩篇","a":["詩"],"c":150,"u":"篇"},{"n":20,"t":"箴言","a":["箴"],"c":31,"u":"章"},{"n":21,"t":"傳道書","a":["傳"],"c":12,"u":"章"},{"n":22,"t":"雅歌","a":["歌"],"c":8,"u":"章"},{"n":23,"t":"以賽亞書","a":["賽","以賽亞"],"c":66,"u":"章"},{"n":24,"t":"耶利米書","a":["耶","耶利米"],"c":52,"u":"章"},{"n":25,"t":"耶利米哀歌","a":["哀"],"c":5,"u":"章"},{"n":26,"t":"以西結書","a":["結","以西結"],"c":48,"u":"章"},{"n":27,"t":"但以理書","a":["但","但以理"],"c":12,"u":"章"},{"n":28,"t":"何西阿書","a":["何","何西阿"],"c":14,"u":"章"},{"n":29,"t":"約珥書","a":["珥","約珥"],"c":3,"u":"章"},{"n":30,"t":"阿摩司書","a":["摩","阿摩司"],"c":9,"u":"章"},{"n":31,"t":"俄巴底亞書","a":["俄","俄巴底亞"],"c":1,"u":"章"},{"n":32,"t":"約拿書","a":["拿","約拿"],"c":4,"u":"章"},{"n":33,"t":"彌迦書","a":["彌","彌迦"],"c":7,"u":"章"},{"n":34,"t":"那鴻書","a":["鴻","那鴻"],"c":3,"u":"章"},{"n":35,"t":"哈巴谷書","a":["哈","哈巴谷"],"c":3,"u":"章"},{"n":36,"t":"西番雅書","a":["番","西番雅"],"c":3,"u":"章"},{"n":37,"t":"哈該書","a":["該","哈該"],"c":2,"u":"章"},{"n":38,"t":"撒迦利亞書","a":["亞","撒迦利亞"],"c":14,"u":"章"},{"n":39,"t":"瑪拉基書","a":["瑪","瑪拉基"],"c":4,"u":"章"},{"n":40,"t":"馬太福音","a":["太","馬太"],"c":28,"u":"章"},{"n":41,"t":"馬可福音","a":["可","馬可"],"c":16,"u":"章"},{"n":42,"t":"路加福音","a":["路","路加"],"c":24,"u":"章"},{"n":43,"t":"約翰福音","a":["約","約翰"],"c":21,"u":"章"},{"n":44,"t":"使徒行傳","a":["徒","行傳"],"c":28,"u":"章"},{"n":45,"t":"羅馬書","a":["羅","羅馬"],"c":16,"u":"章"},{"n":46,"t":"哥林多前書","a":["林前","哥前"],"c":16,"u":"章"},{"n":47,"t":"哥林多後書","a":["林後","哥後"],"c":13,"u":"章"},{"n":48,"t":"加拉太書","a":["加","加拉太"],"c":6,"u":"章"},{"n":49,"t":"以弗所書","a":["弗","以弗所"],"c":6,"u":"章"},{"n":50,"t":"腓立比書","a":["腓","腓立比"],"c":4,"u":"章"},{"n":51,"t":"歌羅西書","a":["西","歌羅西"],"c":4,"u":"章"},{"n":52,"t":"帖撒羅尼迦前書","a":["帖前"],"c":5,"u":"章"},{"n":53,"t":"帖撒羅尼迦後書","a":["帖後"],"c":3,"u":"章"},{"n":54,"t":"提摩太前書","a":["提前"],"c":6,"u":"章"},{"n":55,"t":"提摩太後書","a":["提後"],"c":4,"u":"章"},{"n":56,"t":"提多書","a":["多","提多"],"c":3,"u":"章"},{"n":57,"t":"腓利門書","a":["門","腓利門"],"c":1,"u":"章"},{"n":58,"t":"希伯來書","a":["來","希伯來"],"c":13,"u":"章"},{"n":59,"t":"雅各書","a":["雅","雅各"],"c":5,"u":"章"},{"n":60,"t":"彼得前書","a":["彼前"],"c":5,"u":"章"},{"n":61,"t":"彼得後書","a":["彼後"],"c":3,"u":"章"},{"n":62,"t":"約翰一書","a":["約一","約壹"],"c":5,"u":"章"},{"n":63,"t":"約翰二書","a":["約二","約貳"],"c":1,"u":"章"},{"n":64,"t":"約翰三書","a":["約三","約參"],"c":1,"u":"章"},{"n":65,"t":"猶大書","a":["猶","猶大"],"c":1,"u":"章"},{"n":66,"t":"啟示錄","a":["啟","啟示"],"c":22,"u":"章"}],"sc":[{"n":1,"t":"创世记","a":["创","创世纪"],"c":50,"u":"章"},{"n":2,"t":"出埃及记","a":["出"],"c":40,"u":"章"},{"n":3,"t":"利未记","a":["利"],"c":27,"u":"章"},{"n":4,"t":"民数记","a":["民"],"c":36,"u":"章"},{"n":5,"t":"申命记","a":["申"],"c":34,"u":"章"},{"n":6,"t":"约书亚记","a":["书","约书亚"],"c":24,"u":"章"},{"n":7,"t":"士师记","a":["士"],"c":21,"u":"章"},{"n":8,"t":"路得记","a":["得"],"c":4,"u":"章"},{"n":9,"t":"撒母耳记上","a":["撒上","撒母耳上","撒母耳记上卷"],"c":31,"u":"章"},{"n":10,"t":"撒母耳记下","a":["撒下","撒母耳下"],"c":24,"u":"章"},{"n":11,"t":"列王纪上","a":["王上","列王记上","列王纪上卷"],"c":22,"u":"章"},{"n":12,"t":"列王纪下","a":["王下","列王记下"],"c":25,"u":"章"},{"n":13,"t":"历代志上","a":["代上","历代上"],"c":29,"u":"章"},{"n":14,"t":"历代志下","a":["代下","历代下"],"c":36,"u":"章"},{"n":15,"t":"以斯拉记","a":["拉","以斯拉"],"c":10,"u":"章"},{"n":16,"t":"尼希米记","a":["尼","尼希米"],"c":13,"u":"章"},{"n":17,"t":"以斯帖记","a":["斯","以斯帖"],"c":10,"u":"章"},{"n":18,"t":"约伯记","a":["伯","约伯"],"c":42,"u":"章"},{"n":19,"t":"诗篇","a":["诗"],"c":150,"u":"篇"},{"n":20,"t":"箴言","a":["箴"],"c":31,"u":"章"},{"n":21,"t":"传道书","a":["传"],"c":12,"u":"章"},{"n":22,"t":"雅歌","a":["歌"],"c":8,"u":"章"},{"n":23,"t":"以赛亚书","a":["赛","以赛亚"],"c":66,"u":"章"},{"n":24,"t":"耶利米书","a":["耶","耶利米"],"c":52,"u":"章"},{"n":25,"t":"耶利米哀歌","a":["哀"],"c":5,"u":"章"},{"n":26,"t":"以西结书","a":["结","以西结"],"c":48,"u":"章"},{"n":27,"t":"但以理书","a":["但","但以理"],"c":12,"u":"章"},{"n":28,"t":"何西阿书","a":["何","何西阿"],"c":14,"u":"章"},{"n":29,"t":"约珥书","a":["珥","约珥"],"c":3,"u":"章"},{"n":30,"t":"阿摩司书","a":["摩","阿摩司"],"c":9,"u":"章"},{"n":31,"t":"俄巴底亚书","a":["俄","俄巴底亚"],"c":1,"u":"章"},{"n":32,"t":"约拿书","a":["拿","约拿"],"c":4,"u":"章"},{"n":33,"t":"弥迦书","a":["弥","弥迦"],"c":7,"u":"章"},{"n":34,"t":"那鸿书","a":["鸿","那鸿"],"c":3,"u":"章"},{"n":35,"t":"哈巴谷书","a":["哈","哈巴谷"],"c":3,"u":"章"},{"n":36,"t":"西番雅书","a":["番","西番雅"],"c":3,"u":"章"},{"n":37,"t":"哈该书","a":["该","哈该"],"c":2,"u":"章"},{"n":38,"t":"撒迦利亚书","a":["亚","撒迦利亚"],"c":14,"u":"章"},{"n":39,"t":"玛拉基书","a":["玛","玛拉基"],"c":4,"u":"章"},{"n":40,"t":"马太福音","a":["太","马太"],"c":28,"u":"章"},{"n":41,"t":"马可福音","a":["可","马可"],"c":16,"u":"章"},{"n":42,"t":"路加福音","a":["路","路加"],"c":24,"u":"章"},{"n":43,"t":"约翰福音","a":["约","约翰"],"c":21,"u":"章"},{"n":44,"t":"使徒行传","a":["徒","行传"],"c":28,"u":"章"},{"n":45,"t":"罗马书","a":["罗","罗马"],"c":16,"u":"章"},{"n":46,"t":"哥林多前书","a":["林前","哥前"],"c":16,"u":"章"},{"n":47,"t":"哥林多后书","a":["林后","哥后"],"c":13,"u":"章"},{"n":48,"t":"加拉太书","a":["加","加拉太"],"c":6,"u":"章"},{"n":49,"t":"以弗所书","a":["弗","以弗所"],"c":6,"u":"章"},{"n":50,"t":"腓立比书","a":["腓","腓立比"],"c":4,"u":"章"},{"n":51,"t":"歌罗西书","a":["西","歌罗西"],"c":4,"u":"章"},{"n":52,"t":"帖撒罗尼迦前书","a":["帖前"],"c":5,"u":"章"},{"n":53,"t":"帖撒罗尼迦后书","a":["帖后"],"c":3,"u":"章"},{"n":54,"t":"提摩太前书","a":["提前"],"c":6,"u":"章"},{"n":55,"t":"提摩太后书","a":["提后"],"c":4,"u":"章"},{"n":56,"t":"提多书","a":["多","提多"],"c":3,"u":"章"},{"n":57,"t":"腓利门书","a":["门","腓利门"],"c":1,"u":"章"},{"n":58,"t":"希伯来书","a":["来","希伯来"],"c":13,"u":"章"},{"n":59,"t":"雅各书","a":["雅","雅各"],"c":5,"u":"章"},{"n":60,"t":"彼得前书","a":["彼前"],"c":5,"u":"章"},{"n":61,"t":"彼得后书","a":["彼后"],"c":3,"u":"章"},{"n":62,"t":"约翰一书","a":["约一","约壹"],"c":5,"u":"章"},{"n":63,"t":"约翰二书","a":["约二","约贰"],"c":1,"u":"章"},{"n":64,"t":"约翰三书","a":["约三","约参"],"c":1,"u":"章"},{"n":65,"t":"犹大书","a":["犹","犹大"],"c":1,"u":"章"},{"n":66,"t":"启示录","a":["启","启示"],"c":22,"u":"章"}],"en":[{"n":1,"t":"Genesis","a":["Gen","Ge","Gn"],"c":50,"u":"chapter"},{"n":2,"t":"Exodus","a":["Exod","Ex","Exo"],"c":40,"u":"chapter"},{"n":3,"t":"Leviticus","a":["Lev","Lv"],"c":27,"u":"chapter"},{"n":4,"t":"Numbers","a":["Num","Nm","Nu"],"c":36,"u":"chapter"},{"n":5,"t":"Deuteronomy","a":["Deut","Dt","De"],"c":34,"u":"chapter"},{"n":6,"t":"Joshua","a":["Josh","Jos"],"c":24,"u":"chapter"},{"n":7,"t":"Judges","a":["Judg","Jdg","Jg"],"c":21,"u":"chapter"},{"n":8,"t":"Ruth","a":["Ruth","Ru","Rth"],"c":4,"u":"chapter"},{"n":9,"t":"1 Samuel","a":["1Sam","1 Sam","1Sa","I Sam"],"c":31,"u":"chapter"},{"n":10,"t":"2 Samuel","a":["2Sam","2 Sam","2Sa","II Sam"],"c":24,"u":"chapter"},{"n":11,"t":"1 Kings","a":["1Kgs","1 Kgs","1Ki","I Kgs"],"c":22,"u":"chapter"},{"n":12,"t":"2 Kings","a":["2Kgs","2 Kgs","2Ki","II Kgs"],"c":25,"u":"chapter"},{"n":13,"t":"1 Chronicles","a":["1Chr","1 Chr","1Ch"],"c":29,"u":"chapter"},{"n":14,"t":"2 Chronicles","a":["2Chr","2 Chr","2Ch"],"c":36,"u":"chapter"},{"n":15,"t":"Ezra","a":["Ezra","Ezr"],"c":10,"u":"chapter"},{"n":16,"t":"Nehemiah","a":["Neh","Ne"],"c":13,"u":"chapter"},{"n":17,"t":"Esther","a":["Esth","Est"],"c":10,"u":"chapter"},{"n":18,"t":"Job","a":["Job","Jb"],"c":42,"u":"chapter"},{"n":19,"t":"Psalms","a":["Ps","Psa","Psalm"],"c":150,"u":"Psalm"},{"n":20,"t":"Proverbs","a":["Prov","Pr","Pro"],"c":31,"u":"chapter"},{"n":21,"t":"Ecclesiastes","a":["Eccl","Ecc","Ec"],"c":12,"u":"chapter"},{"n":22,"t":"Song of Songs","a":["Song","SS","Sng"],"c":8,"u":"chapter"},{"n":23,"t":"Isaiah","a":["Isa","Is"],"c":66,"u":"chapter"},{"n":24,"t":"Jeremiah","a":["Jer","Je"],"c":52,"u":"chapter"},{"n":25,"t":"Lamentations","a":["Lam","La"],"c":5,"u":"chapter"},{"n":26,"t":"Ezekiel","a":["Ezek","Eze","Ezk"],"c":48,"u":"chapter"},{"n":27,"t":"Daniel","a":["Dan","Da","Dn"],"c":12,"u":"chapter"},{"n":28,"t":"Hosea","a":["Hos","Ho"],"c":14,"u":"chapter"},{"n":29,"t":"Joel","a":["Joel","Jl"],"c":3,"u":"chapter"},{"n":30,"t":"Amos","a":["Amos","Am"],"c":9,"u":"chapter"},{"n":31,"t":"Obadiah","a":["Obad","Ob"],"c":1,"u":"chapter"},{"n":32,"t":"Jonah","a":["Jonah","Jon"],"c":4,"u":"chapter"},{"n":33,"t":"Micah","a":["Mic","Mi"],"c":7,"u":"chapter"},{"n":34,"t":"Nahum","a":["Nah","Na"],"c":3,"u":"chapter"},{"n":35,"t":"Habakkuk","a":["Hab"],"c":3,"u":"chapter"},{"n":36,"t":"Zephaniah","a":["Zeph","Zep"],"c":3,"u":"chapter"},{"n":37,"t":"Haggai","a":["Hag","Hg"],"c":2,"u":"chapter"},{"n":38,"t":"Zechariah","a":["Zech","Zec"],"c":14,"u":"chapter"},{"n":39,"t":"Malachi","a":["Mal","Ml"],"c":4,"u":"chapter"},{"n":40,"t":"Matthew","a":["Matt","Mt"],"c":28,"u":"chapter"},{"n":41,"t":"Mark","a":["Mark","Mk","Mr"],"c":16,"u":"chapter"},{"n":42,"t":"Luke","a":["Luke","Lk","Lu"],"c":24,"u":"chapter"},{"n":43,"t":"John","a":["John","Jn","Joh"],"c":21,"u":"chapter"},{"n":44,"t":"Acts","a":["Acts","Ac"],"c":28,"u":"chapter"},{"n":45,"t":"Romans","a":["Rom","Ro","Rm"],"c":16,"u":"chapter"},{"n":46,"t":"1 Corinthians","a":["1Cor","1 Cor","1Co"],"c":16,"u":"chapter"},{"n":47,"t":"2 Corinthians","a":["2Cor","2 Cor","2Co"],"c":13,"u":"chapter"},{"n":48,"t":"Galatians","a":["Gal","Ga"],"c":6,"u":"chapter"},{"n":49,"t":"Ephesians","a":["Eph","Ep"],"c":6,"u":"chapter"},{"n":50,"t":"Philippians","a":["Phil","Php"],"c":4,"u":"chapter"},{"n":51,"t":"Colossians","a":["Col","Co"],"c":4,"u":"chapter"},{"n":52,"t":"1 Thessalonians","a":["1Thess","1 Thess","1Th"],"c":5,"u":"chapter"},{"n":53,"t":"2 Thessalonians","a":["2Thess","2 Thess","2Th"],"c":3,"u":"chapter"},{"n":54,"t":"1 Timothy","a":["1Tim","1 Tim","1Ti"],"c":6,"u":"chapter"},{"n":55,"t":"2 Timothy","a":["2Tim","2 Tim","2Ti"],"c":4,"u":"chapter"},{"n":56,"t":"Titus","a":["Titus","Tit"],"c":3,"u":"chapter"},{"n":57,"t":"Philemon","a":["Phlm","Phm"],"c":1,"u":"chapter"},{"n":58,"t":"Hebrews","a":["Heb","Hbr"],"c":13,"u":"chapter"},{"n":59,"t":"James","a":["Jas","Jam"],"c":5,"u":"chapter"},{"n":60,"t":"1 Peter","a":["1Pet","1 Pet","1Pe"],"c":5,"u":"chapter"},{"n":61,"t":"2 Peter","a":["2Pet","2 Pet","2Pe"],"c":3,"u":"chapter"},{"n":62,"t":"1 John","a":["1John","1 John","1Jn"],"c":5,"u":"chapter"},{"n":63,"t":"2 John","a":["2John","2 John","2Jn"],"c":1,"u":"chapter"},{"n":64,"t":"3 John","a":["3John","3 John","3Jn"],"c":1,"u":"chapter"},{"n":65,"t":"Jude","a":["Jude","Jud"],"c":1,"u":"chapter"},{"n":66,"t":"Revelation","a":["Rev","Re","Rv"],"c":22,"u":"chapter"}],"w":{"tc":{"v":"節","to":"到"},"sc":{"v":"节","to":"到"},"en":{"v":"","to":"-"}},"order":{"tc":[["帖撒羅尼迦前書",52],["帖撒羅尼迦後書",53],["撒母耳記上卷",9],["俄巴底亞書",31],["列王紀上卷",11],["哥林多前書",46],["哥林多後書",47],["提摩太前書",54],["提摩太後書",55],["撒母耳記上",9],["撒母耳記下",10],["撒迦利亞書",38],["耶利米哀歌",25],["以弗所書",49],["以斯帖記",17],["以斯拉記",15],["以西結書",26],["以賽亞書",23],["但以理書",27],["何西阿書",28],["使徒行傳",44],["俄巴底亞",31],["出埃及記",2],["列王紀上",11],["列王紀下",12],["列王記上",11],["列王記下",12],["加拉太書",48],["哈巴谷書",35],["尼希米記",16],["希伯來書",58],["彼得前書",60],["彼得後書",61],["撒母耳上",9],["撒母耳下",10],["撒迦利亞",38],["歌羅西書",51],["歷代志上",13],["歷代志下",14],["瑪拉基書",39],["約書亞記",6],["約翰一書",62],["約翰三書",64],["約翰二書",63],["約翰福音",43],["耶利米書",24],["腓利門書",57],["腓立比書",50],["西番雅書",36],["路加福音",42],["阿摩司書",30],["馬可福音",41],["馬太福音",40],["以弗所",49],["以斯帖",17],["以斯拉",15],["以西結",26],["以賽亞",23],["但以理",27],["何西阿",28],["傳道書",21],["利未記",3],["創世紀",1],["創世記",1],["加拉太",48],["哈巴谷",35],["哈該書",37],["啟示錄",66],["士師記",7],["尼希米",16],["希伯來",58],["彌迦書",33],["提多書",56],["歌羅西",51],["歷代上",13],["歷代下",14],["民數記",4],["猶大書",65],["瑪拉基",39],["申命記",5],["約伯記",18],["約拿書",32],["約書亞",6],["約珥書",29],["羅馬書",45],["耶利米",24],["腓利門",57],["腓立比",50],["西番雅",36],["路得記",8],["那鴻書",34],["阿摩司",30],["雅各書",59],["代上",13],["代下",14],["哈該",37],["哥前",46],["哥後",47],["啟示",66],["帖前",52],["帖後",53],["彌迦",33],["彼前",60],["彼後",61],["提前",54],["提多",56],["提後",55],["撒上",9],["撒下",10],["林前",46],["林後",47],["猶大",65],["王上",11],["王下",12],["箴言",20],["約一",62],["約三",64],["約二",63],["約伯",18],["約參",64],["約壹",62],["約拿",32],["約珥",29],["約翰",43],["約貳",63],["羅馬",45],["行傳",44],["詩篇",19],["路加",42],["那鴻",34],["雅各",59],["雅歌",22],["馬可",41],["馬太",40],["亞",38],["伯",18],["但",27],["何",28],["來",58],["俄",31],["傳",21],["出",2],["利",3],["創",1],["加",48],["可",41],["哀",25],["哈",35],["啟",66],["士",7],["多",56],["太",40],["尼",16],["弗",49],["彌",33],["徒",44],["得",8],["拉",15],["拿",32],["摩",30],["斯",17],["書",6],["歌",22],["民",4],["猶",65],["珥",29],["瑪",39],["申",5],["番",36],["箴",20],["約",43],["結",26],["羅",45],["耶",24],["腓",50],["西",51],["詩",19],["該",37],["賽",23],["路",42],["門",57],["雅",59],["鴻",34]],"sc":[["帖撒罗尼迦前书",52],["帖撒罗尼迦后书",53],["撒母耳记上卷",9],["俄巴底亚书",31],["列王纪上卷",11],["哥林多前书",46],["哥林多后书",47],["提摩太前书",54],["提摩太后书",55],["撒母耳记上",9],["撒母耳记下",10],["撒迦利亚书",38],["耶利米哀歌",25],["以弗所书",49],["以斯帖记",17],["以斯拉记",15],["以西结书",26],["以赛亚书",23],["但以理书",27],["何西阿书",28],["使徒行传",44],["俄巴底亚",31],["出埃及记",2],["列王纪上",11],["列王纪下",12],["列王记上",11],["列王记下",12],["加拉太书",48],["历代志上",13],["历代志下",14],["哈巴谷书",35],["尼希米记",16],["希伯来书",58],["彼得前书",60],["彼得后书",61],["撒母耳上",9],["撒母耳下",10],["撒迦利亚",38],["歌罗西书",51],["玛拉基书",39],["约书亚记",6],["约翰一书",62],["约翰三书",64],["约翰二书",63],["约翰福音",43],["耶利米书",24],["腓利门书",57],["腓立比书",50],["西番雅书",36],["路加福音",42],["阿摩司书",30],["马可福音",41],["马太福音",40],["以弗所",49],["以斯帖",17],["以斯拉",15],["以西结",26],["以赛亚",23],["传道书",21],["但以理",27],["何西阿",28],["创世纪",1],["创世记",1],["利未记",3],["加拉太",48],["历代上",13],["历代下",14],["启示录",66],["哈巴谷",35],["哈该书",37],["士师记",7],["尼希米",16],["希伯来",58],["弥迦书",33],["提多书",56],["歌罗西",51],["民数记",4],["犹大书",65],["玛拉基",39],["申命记",5],["约书亚",6],["约伯记",18],["约拿书",32],["约珥书",29],["罗马书",45],["耶利米",24],["腓利门",57],["腓立比",50],["西番雅",36],["路得记",8],["那鸿书",34],["阿摩司",30],["雅各书",59],["代上",13],["代下",14],["启示",66],["哈该",37],["哥前",46],["哥后",47],["帖前",52],["帖后",53],["弥迦",33],["彼前",60],["彼后",61],["提前",54],["提后",55],["提多",56],["撒上",9],["撒下",10],["林前",46],["林后",47],["犹大",65],["王上",11],["王下",12],["箴言",20],["约一",62],["约三",64],["约二",63],["约伯",18],["约参",64],["约壹",62],["约拿",32],["约珥",29],["约翰",43],["约贰",63],["罗马",45],["行传",44],["诗篇",19],["路加",42],["那鸿",34],["雅各",59],["雅歌",22],["马可",41],["马太",40],["书",6],["亚",38],["传",21],["伯",18],["但",27],["何",28],["俄",31],["出",2],["创",1],["利",3],["加",48],["可",41],["启",66],["哀",25],["哈",35],["士",7],["多",56],["太",40],["尼",16],["弗",49],["弥",33],["徒",44],["得",8],["拉",15],["拿",32],["摩",30],["斯",17],["来",58],["歌",22],["民",4],["犹",65],["玛",39],["珥",29],["申",5],["番",36],["箴",20],["约",43],["结",26],["罗",45],["耶",24],["腓",50],["西",51],["诗",19],["该",37],["赛",23],["路",42],["门",57],["雅",59],["鸿",34]],"en":[["1 Thessalonians",52],["2 Thessalonians",53],["1 Corinthians",46],["2 Corinthians",47],["Song of Songs",22],["1 Chronicles",13],["2 Chronicles",14],["Ecclesiastes",21],["Lamentations",25],["Deuteronomy",5],["Philippians",50],["Colossians",51],["Revelation",66],["1 Timothy",54],["2 Timothy",55],["Ephesians",49],["Galatians",48],["Leviticus",3],["Zechariah",38],["Zephaniah",36],["1 Samuel",9],["2 Samuel",10],["Habakkuk",35],["Jeremiah",24],["Nehemiah",16],["Philemon",57],["Proverbs",20],["1 Kings",11],["1 Peter",60],["1 Thess",52],["2 Kings",12],["2 Peter",61],["2 Thess",53],["Ezekiel",26],["Genesis",1],["Hebrews",58],["Malachi",39],["Matthew",40],["Numbers",4],["Obadiah",31],["1 John",62],["1 John",62],["1Thess",52],["2 John",63],["2 John",63],["2Thess",53],["3 John",64],["3 John",64],["Daniel",27],["Esther",17],["Exodus",2],["Haggai",37],["II Kgs",12],["II Sam",10],["Isaiah",23],["Joshua",6],["Judges",7],["Psalms",19],["Romans",45],["1 Chr",13],["1 Cor",46],["1 Kgs",11],["1 Pet",60],["1 Sam",9],["1 Tim",54],["1John",62],["2 Chr",14],["2 Cor",47],["2 Kgs",12],["2 Pet",61],["2 Sam",10],["2 Tim",55],["2John",63],["3John",64],["Hosea",28],["I Kgs",11],["I Sam",9],["James",59],["Jonah",32],["Jonah",32],["Micah",33],["Nahum",34],["Psalm",19],["Titus",56],["Titus",56],["1Chr",13],["1Cor",46],["1Kgs",11],["1Pet",60],["1Sam",9],["1Tim",54],["2Chr",14],["2Cor",47],["2Kgs",12],["2Pet",61],["2Sam",10],["2Tim",55],["Acts",44],["Acts",44],["Amos",30],["Amos",30],["Deut",5],["Eccl",21],["Esth",17],["Exod",2],["Ezek",26],["Ezra",15],["Ezra",15],["Joel",29],["Joel",29],["John",43],["John",43],["Josh",6],["Jude",65],["Jude",65],["Judg",7],["Luke",42],["Luke",42],["Mark",41],["Mark",41],["Matt",40],["Obad",31],["Phil",50],["Phlm",57],["Prov",20],["Ruth",8],["Ruth",8],["Song",22],["Zech",38],["Zeph",36],["1Ch",13],["1Co",46],["1Jn",62],["1Ki",11],["1Pe",60],["1Sa",9],["1Th",52],["1Ti",54],["2Ch",14],["2Co",47],["2Jn",63],["2Ki",12],["2Pe",61],["2Sa",10],["2Th",53],["2Ti",55],["3Jn",64],["Col",51],["Dan",27],["Ecc",21],["Eph",49],["Est",17],["Exo",2],["Eze",26],["Ezk",26],["Ezr",15],["Gal",48],["Gen",1],["Hab",35],["Hag",37],["Hbr",58],["Heb",58],["Hos",28],["Isa",23],["Jam",59],["Jas",59],["Jdg",7],["Jer",24],["Job",18],["Job",18],["Joh",43],["Jon",32],["Jos",6],["Jud",65],["Lam",25],["Lev",3],["Mal",39],["Mic",33],["Nah",34],["Neh",16],["Num",4],["Phm",57],["Php",50],["Pro",20],["Psa",19],["Rev",66],["Rom",45],["Rth",8],["Sng",22],["Tit",56],["Zec",38],["Zep",36],["Ac",44],["Am",30],["Co",51],["Da",27],["De",5],["Dn",27],["Dt",5],["Ec",21],["Ep",49],["Ex",2],["Ga",48],["Ge",1],["Gn",1],["Hg",37],["Ho",28],["Is",23],["Jb",18],["Je",24],["Jg",7],["Jl",29],["Jn",43],["La",25],["Lk",42],["Lu",42],["Lv",3],["Mi",33],["Mk",41],["Ml",39],["Mr",41],["Mt",40],["Na",34],["Ne",16],["Nm",4],["Nu",4],["Ob",31],["Pr",20],["Ps",19],["Re",66],["Rm",45],["Ro",45],["Ru",8],["Rv",66],["SS",22]]}};

if (typeof module !== 'undefined' && module.exports) module.exports = BOOKS321;

/* ============================================================================
 * 321 App Core — 經文出處  scripture.js  v1.0.0
 * ----------------------------------------------------------------------------
 * 把文字裡的經文出處認出來：變成可點的連結，或展開成口語唸法。
 *
 * 抽出來的理由，是這一組最容易**靜默失效**。
 * 領導力 App 的簡體書卷表是手寫的，漏了路加福音與大約 30 個簡稱——
 * 簡體讀者看到的出處就是不會變成連結，畫面上沒有任何異常，沒有人會回報。
 * 表一手寫，漏掉是遲早的事；所以這裡的表是 mk_books.py 機械產生的（books.js）。
 *
 * 需要 books.js 先載入。
 *
 * 認得出來的寫法
 *   約3:16        約 3:16        約翰福音3:16
 *   太28:19-20    太28:19–20（連接號、破折號、波浪號都認）
 *   創1:1-2:3     跨章
 *   詩23篇        羅8章          約壹3:1
 *   John 3:16     1 Cor 13:4-7（英文版）
 *
 * 三道保險
 *   · 名字由長到短比對——否則「約拿1:1」會被當成約翰福音
 *   · 章數超出該卷範圍就**不當作出處**（「多 5:100」不是提多書）
 *   · HTML 標籤內、已經是連結的地方，一概不動
 * ==========================================================================*/

var REF321 = (function () {
  'use strict';

  var DEF = {
    lang: 'tc',            // tc / sc / en
    /* class 用 ref321，不用 vs——創世記與啟示錄的 .vs 是「經文那一列」，
       display:flex。核心若佔用同一個名字，出處連結會整條被撐成一整行，
       而且完全不會報錯。核心的 class 一律帶自己的前綴。 */
    cls: 'ref321',
    attr: 'data-ref',      // 連結帶的屬性
    onOpen: null,          // fn(ref)  點下去要做什麼（不給就不掛 onclick）
    inApp: null,           // fn(n, ch) -> bool  這個 App 自己開得了嗎
    only: null,            // 只認這幾卷（例如講義 App 只想連本卷）；給 n 的陣列
    speakUnit: true,       // 唸出來時要不要說「章」「節」
    maxChapter: true,      // 章數超出範圍就不算出處
    /* 單字簡稱＋章範圍（創2-4）算不算出處。
       算（預設）：主耀要的「創2～4 要唸出完整書卷名」就成立。
       不算：更保守，但「創2-4」會原封不動唸成「創二減四」。
       兩種都有道理，所以留成設定。 */
    rangeNoColon: true,
    /* 單字簡稱（約、書、多、來…）在中文裡最容易誤判，因為中文沒有詞界：
         「很多5個」「後來3年」——「多」「來」都是書卷簡稱。
       所以單字簡稱**一定要是冒號式**（約3:16）才算出處；
       「多5」「來3章」不算。這一條擋掉絕大多數誤判，又不必為每個字
       維護一張「哪些字不算」的表——那種表跟手寫書卷表一樣，一定會漏。 */
    shortNeedsColon: true,
    /* 再嚴一級：單字簡稱前面不可以是中文字。
       可以擋掉「大約3:1的比例」這種比例寫法，代價是「請讀太28:19」也不認了
       （要寫成「請讀 太28:19」）。預設關著，怕誤判的 App 再打開。 */
    strictShort: false,
    /* 還要認哪幾個語版的書名（不給就用預設：繁簡互通，英文只認英文）*/
    alsoLang: null
  };

  var C = null, T = null, ORDER = null, BY_N = null, W = null;

  function ext(a, b) { for (var k in b) if (b.hasOwnProperty(k)) a[k] = b[k]; return a; }
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  /* ── 書卷表 ───────────────────────────────────────────────────────── */

  /* 認得的語版：預設繁簡互通。
     小智的回答是模型寫的，簡體版的 App 也可能收到一句繁體——
     只認一邊的話，那一句裡的出處就整排不會變成連結，而且沒有任何錯誤訊息。
     顯示與唸法仍然照 C.lang 走。 */
  var ALSO = { tc: ['sc'], sc: ['tc'], en: [] };

  function load(lang) {
    if (typeof BOOKS321 === 'undefined') throw new Error('scripture.js 需要先載入 books.js');
    T = BOOKS321[lang] || BOOKS321.tc;
    W = (BOOKS321.w && (BOOKS321.w[lang] || BOOKS321.w.tc)) || { v: '節', to: '到' };
    BY_N = {};
    for (var i = 0; i < T.length; i++) BY_N[T[i].n] = T[i];

    var langs = [lang].concat(C.alsoLang || ALSO[lang] || []);
    var seen = {}, all = [];
    for (var L = 0; L < langs.length; L++) {
      var o = BOOKS321.order[langs[L]];
      if (!o) continue;
      for (var j = 0; j < o.length; j++) {
        var k = o[j][0];
        if (seen[k]) continue;
        seen[k] = 1; all.push(o[j]);
      }
    }
    all.sort(function (a, b) { return b[0].length - a[0].length; });
    ORDER = all;
  }

  function book(x) {
    if (typeof x === 'number') return BY_N[x] || null;
    var s = String(x || '').replace(/^\s+|\s+$/g, '');
    for (var i = 0; i < ORDER.length; i++) if (ORDER[i][0] === s) return BY_N[ORDER[i][1]];
    /* 英文：大小寫與空白無關 */
    var k = s.toLowerCase().replace(/[\s.]/g, '');
    for (i = 0; i < ORDER.length; i++) {
      if (String(ORDER[i][0]).toLowerCase().replace(/[\s.]/g, '') === k) return BY_N[ORDER[i][1]];
    }
    return null;
  }

  /* ── 認出處 ──────────────────────────────────────────────────────── */

  var DASH = '[-\u2010\u2011\u2012\u2013\u2014\uFF0D~\uFF5E]';
  var NUM = '\\d{1,3}';

  /* 名字後面接的數字部分：
       3:16        3:16-18       3:16-4:2       3        3章／3篇 */
  var TAIL = new RegExp(
    '^\\s*(' + NUM + ')' +
    '(?:\\s*([:\uFF1A\u7ae0\u7bc7])\\s*(' + NUM + ')?)?' +
    '(?:\\s*' + DASH + '\\s*(' + NUM + ')(?:\\s*[:\uFF1A]\\s*(' + NUM + '))?)?' +
    '\\s*[\u7bc0\u7ae0\u7bc7]?'
  );

  /* 量詞。單字簡稱＋範圍（多2-3）後面若跟著這些字，那是日常中文不是出處。 */
  var UNIT = /[個天年月日次人位間本張塊條頁週歲元倍成分秒點度斤台件場句字項步層遍回%％、]/;

  function isLetter(ch) { return /[A-Za-z]/.test(ch || ''); }
  function isHan(ch) { return /[\u3400-\u4dbf\u4e00-\u9fff]/.test(ch || ''); }

  /* 從 pos 開始，看看是不是一筆出處。是的話回傳 {…, end}，不是就 null */
  function at(text, pos) {
    for (var i = 0; i < ORDER.length; i++) {
      var name = ORDER[i][0], n = ORDER[i][1];
      if (text.substr(pos, name.length) !== name) continue;
      if (C.only && C.only.indexOf(n) < 0) continue;
      /* 英文書名前後不能黏著別的字母（"Job" 不可以從 "Jobs" 裡切出來）*/
      if (isLetter(name.charAt(0))) {
        if (isLetter(text.charAt(pos - 1))) continue;
        if (isLetter(text.charAt(pos + name.length))) continue;
      } else if (name.length === 1 && C.strictShort && isHan(text.charAt(pos - 1))) {
        continue;                                    // 「大約3:1」不是約翰福音
      }
      var rest = text.slice(pos + name.length);
      var m = TAIL.exec(rest);
      if (!m || !m[1]) continue;
      /* 單字簡稱要有明確標記才算：冒號式（約3:16）或帶單位詞（羅8章）。
         沒有標記的「很多5個」「後來3年」一律不算。

         一個例外：帶範圍的寫法（創2-4、創2～4）。
         「多5」可能是「很多五個」，但「多2-3」幾乎一定是提多書——
         範圍符號本身就是很強的訊號。

         不過還是要擋一種：後面跟著量詞的。
         「約2-3個」「來3-5次」「多2-3天」都是日常中文，不是出處。 */
      var sep = m[2] || '';
      if (name.length === 1 && C.shortNeedsColon && !isLetter(name.charAt(0)) && !sep) {
        var isRange = m[4] != null && m[3] == null;
        if (!isRange || !C.rangeNoColon) continue;
        var tail = m[0].replace(/\s+$/, '');
        if (UNIT.test(text.charAt(pos + name.length + tail.length))) continue;
      }

      var b = BY_N[n];
      var ch = +m[1];
      if (C.maxChapter && (ch < 1 || ch > b.c)) continue;   // 超出範圍就不是出處

      var v = m[3] ? +m[3] : 0;
      var ch2 = 0, v2 = 0;
      if (m[4] != null) {
        if (m[5] != null) { ch2 = +m[4]; v2 = +m[5]; }      // 1:1-2:3 跨章
        else if (v) { v2 = +m[4]; }                          // 3:16-18
        else { ch2 = +m[4]; }                                // 3-4 章
      }
      if (ch2 && C.maxChapter && ch2 > b.c) continue;

      var raw = text.substr(pos, name.length + m[0].length);
      /* 結尾若只是空白，不要吃進去 */
      raw = raw.replace(/\s+$/, '');
      return {
        n: n, book: b, name: name, ch: ch, v: v, ch2: ch2, v2: v2,
        raw: raw, start: pos, end: pos + raw.length,
        id: n + '|' + ch + (v ? ':' + v : '')
      };
    }
    return null;
  }

  /* 掃一整段純文字，回傳所有出處 */
  function find(text) {
    text = String(text == null ? '' : text);
    var out = [], i = 0;
    while (i < text.length) {
      var r = at(text, i);
      if (r) { out.push(r); i = r.end; } else { i++; }
    }
    return out;
  }

  /* 只認一筆（整個字串就是一個出處）*/
  function parse(s) {
    var a = find(s);
    return (a.length === 1 && a[0].raw.length === String(s).replace(/^\s+|\s+$/g, '').length)
      ? a[0] : (a[0] || null);
  }

  /* ── 變成連結 ────────────────────────────────────────────────────
   * HTML 標籤裡面、已經是 <a> 的地方一概不動——否則會把 href 裡的
   * 「創1:1」也換掉，整個連結就壞了。
   * ------------------------------------------------------------------ */

  function linkify(html, opt) {
    opt = opt || {};
    html = String(html == null ? '' : html);
    var out = '', i = 0, inTag = false, depthA = 0, buf = '';

    function flush() {
      if (!buf) return;
      out += mark(buf, opt);
      buf = '';
    }

    while (i < html.length) {
      var ch = html.charAt(i);
      if (!inTag && ch === '<') {
        flush();
        inTag = true;
        var close = html.indexOf('>', i);
        var tag = close < 0 ? html.slice(i) : html.slice(i, close + 1);
        if (/^<a\b/i.test(tag)) depthA++;
        else if (/^<\/a\b/i.test(tag)) depthA = Math.max(0, depthA - 1);
        out += tag;
        i += tag.length;
        inTag = false;
        continue;
      }
      if (depthA > 0) { out += ch; i++; continue; }          // 連結裡面不動
      buf += ch; i++;
    }
    flush();
    return out;
  }

  function mark(text, opt) {
    var refs = find(text);
    if (!refs.length) return text;
    var out = '', last = 0;
    for (var i = 0; i < refs.length; i++) {
      var r = refs[i];
      out += text.slice(last, r.start) + anchor(r, opt);
      last = r.end;
    }
    return out + text.slice(last);
  }

  function anchor(r, opt) {
    opt = opt || {};
    var here = C.inApp ? !!C.inApp(r.n, r.ch) : false;
    var a = '<a class="' + C.cls + (here ? ' ' + C.cls + '-here' : '') + '"' +
      ' ' + C.attr + '="' + esc(r.id) + '"' +
      ' title="' + esc(full(r)) + '"';
    if (C.onOpen) a += ' onclick="event.stopPropagation();REF321.open(\'' + esc(r.id) + '\')"';
    return a + '>' + esc(r.raw) + '</a>';
  }

  function open(id) {
    if (!C.onOpen) return;
    var p = String(id).split('|'), n = +p[0], cv = (p[1] || '').split(':');
    var r = { n: n, book: BY_N[n], ch: +cv[0] || 0, v: +cv[1] || 0, id: id };
    C.onOpen(r);
  }

  /* ── 唸出來 ──────────────────────────────────────────────────────
   * 「太28:19-20」語音引擎會唸成「太二十八冒號十九減二十」。
   * 展開成「馬太福音二十八章十九到二十節」才唸得對。
   * 詩篇的單位詞是「篇」不是「章」——這一條各 App 都踩過。
   * ------------------------------------------------------------------ */

  function cn(n) {
    n = parseInt(n, 10);
    var d = '零一二三四五六七八九';
    if (isNaN(n)) return '';
    if (n < 10) return d.charAt(n);
    if (n < 20) return '十' + (n % 10 ? d.charAt(n % 10) : '');
    if (n < 100) return d.charAt(Math.floor(n / 10)) + '十' + (n % 10 ? d.charAt(n % 10) : '');
    if (n < 1000) {
      var h = d.charAt(Math.floor(n / 100)) + '百', r = n % 100;
      if (!r) return h;
      if (r < 10) return h + '零' + d.charAt(r);
      /* 一百一十九，不是一百十九——十位數在百位後面要把「一」唸出來 */
      return h + d.charAt(Math.floor(r / 10)) + '十' + (r % 10 ? d.charAt(r % 10) : '');
    }
    return String(n);
  }

  function full(r) {
    var b = r.book, unit = b.u || '章';
    if (C.lang === 'en') {
      var s = b.t + ' ' + r.ch;
      if (r.v) s += ':' + r.v;
      if (r.ch2 && r.v2) s += '-' + r.ch2 + ':' + r.v2;
      else if (r.v2) s += '-' + r.v2;
      else if (r.ch2) s += '-' + r.ch2;
      return s;
    }
    /* 單位詞只唸一次。
       「二到四章」，不是「二章到四章」；
       「十九到二十節」，不是「十九節到二十節」。
       多唸一次不算錯，但唸起來很鈍，而且一課裡會出現幾十次。 */
    if (r.ch2 && !r.v && !r.v2) return b.t + cn(r.ch) + W.to + cn(r.ch2) + unit;

    var t = b.t + cn(r.ch) + unit;
    if (r.v) t += cn(r.v) + (r.v2 && !r.ch2 ? W.to + cn(r.v2) : '') + W.v;
    if (r.ch2 && r.v2) t += W.to + cn(r.ch2) + unit + cn(r.v2) + W.v;
    else if (r.ch2) t += W.to + cn(r.ch2) + unit;
    return t;
  }

  /* ── 括號裡的出處不用唸 ──────────────────────────────────────────
   * 講義裡到處是「……神就是愛（約壹4:8）」這種註記。
   * 那個括號是給眼睛看的——讀者想查的時候有得查。
   * 唸出來就變成「神就是愛，約翰一書四章八節」，句子的氣被打斷了，
   * 而且聽的人根本記不住那一串數字。
   *
   * 但不是所有括號都能拿掉。「（這裡的『愛』是 agape）」是說明，
   * 拿掉就少了一塊。所以判準是：
   *
   *     把括號裡的出處拿走之後，還剩下有意義的字嗎？
   *     沒有 → 整個括號拿掉。有 → 原封不動留著。
   *
   * 剩下來只算這些不算數：參、見、另見、比較、又、cf.、標點、空白。
   * -------------------------------------------------------------------- */

  var FILLER = /^[\s，,、;；。・·\-–—~～和與及或]*(?:參|參看|參閱|見|另見|另參|比較|又見|又|詳|cf\.?|see|compare)?[\s，,、;；。・·\-–—~～]*$/i;

  function dropParenRefs(text) {
    text = String(text == null ? '' : text);
    /* 全形與半形的括號都要認。不用貪婪比對——括號不會巢狀。 */
    return text.replace(/[（(]([^（()）]*)[)）]/g, function (whole, inner) {
      var refs = find(inner);
      if (!refs.length) return whole;              // 裡面根本沒有出處
      var rest = '', last = 0, i;
      for (i = 0; i < refs.length; i++) {
        rest += inner.slice(last, refs[i].start);
        last = refs[i].end;
      }
      rest += inner.slice(last);
      if (!FILLER.test(rest)) return whole;        // 還有話要說，留著
      return '';
    })
      /* 拿掉之後會留下縫：「God is love （…），that is」變成
         「God is love ，that is」——一個空白掉在逗號前面。
         英文版特別明顯，中文版則會多出兩個空格。 */
      .replace(/[ \t]+([，。、；：！？,.;:!?）)」』])/g, '$1')
      .replace(/([（(「『])[ \t]+/g, '$1')
      .replace(/[ \t]{2,}/g, ' ');
  }

  /* 把一段文字裡的出處通通換成口語唸法 */
  function speak(text) {
    text = String(text == null ? '' : text);
    var refs = find(text);
    if (!refs.length) return text;
    var out = '', last = 0;
    for (var i = 0; i < refs.length; i++) {
      out += text.slice(last, refs[i].start) + full(refs[i]);
      last = refs[i].end;
    }
    return out + text.slice(last);
  }

  /* ── 掛上 ─────────────────────────────────────────────────────────── */

  function init(cfg) {
    C = ext(ext({}, DEF), cfg || {});
    load(C.lang);
    return API;
  }

  function setLang(lang) { C.lang = lang; load(lang); }

  var API = {
    init: init, setLang: setLang,
    find: find, parse: parse, book: book,
    linkify: linkify, speak: speak, format: full, open: open,
    dropParenRefs: dropParenRefs,
    cn: cn,
    books: function () { return T; },
    count: function () { return T ? T.length : 0; },
    version: '1.1.0'
  };
  return API;
})();

if (typeof module !== 'undefined' && module.exports) module.exports = REF321;

/* ============================================================================
 * 321 App Core — 朗讀模組  tts.js  v1.4.0
 * ----------------------------------------------------------------------------
 * 這一份把「朗讀」這一整組功能從創世記講義 App 抽出來，收成一個可以掛到任何
 * 321 App 上的模組。抽出來的理由很實際：這一組功能在五個 App 裡各自被重新做過
 * 一次（破音字校正 4 次、朗讀跟讀 4 次、串流切塊 3 次），而且每一次都重新踩了
 * 同一批坑。
 *
 * 包含的功能
 *   · 串流播放      先抓兩段就開播，邊播邊抓，不必等整課下載完
 *   · 逐句標示      播到哪一句，畫面上那一句就亮起來
 *   · 自動跟讀      畫面跟著捲，使用者自己捲過之後先不搶
 *   · 離線          音檔逐段存 IndexedDB，可整課預先下載
 *   · 背景播放      MediaSession ＋ Wake Lock ＋ 看門狗（被打斷會自己接回來）
 *   · 冷啟動        開機預熱 ＋ 退避重試，第一次朗讀不會掉到機器音
 *   · 破音字        一張表，繁體 pattern 自動展開簡體
 *   · 重繪重綁      畫線／換色／寫筆記重繪之後，標示會自己回到原位
 *   · 開始暫停停止  三顆按鈕各按各的，不是一顆切換
 *   · 停在哪裡      停止／暫停時記住位置，下次接著讀；也可以指定從第幾句起
 *
 * 語法：ES5。不是為了復古，是為了讓 WPS WebView 那幾支 App（空中團契、晨讀321）
 * 也能共用同一份——核心只做一次決定，全家都受益。
 *
 * 掛法：見 README.md 的「宿主契約」。核心不認識任何一個 App 的資料結構，
 * App 專屬的部分全部由 cfg 的幾個函式提供。
 * ==========================================================================*/

var TTS321 = (function () {
  'use strict';

  /* ── 預設值 ────────────────────────────────────────────────────────── */

  var DEF = {
    worker: '',
    db: 'r321_tts',
    store: 'a',
    voices: {},
    defaultVoice: '',
    lang: 'zh-TW',
    /* 中文一句約 110 字；英文一句長得多，所以每個 App 自己給 */
    chunk: { punct: '。！？；\n', min: 110, max: 300 },
    sil: { s: 140, c: 140, e: 260 },
    say: [],              // 破音字修正 [[RegExp, '替代字'], …]
    t2s: null,            // 繁→簡：單字表 {繁:簡} 或 fn(str)->str；給了就自動展開 say 的簡體版
    script: null,         // 'tc' | 'sc' | fn()->'tc'|'sc'；知道是哪一套就只產那一套
    preStart: 2,          // 抓到幾段就開播
    preAhead: 8,          // 往前預抓幾段
    parallel: 4,          // 同時幾個請求
    retry: [800, 1600],   // 退避重試（毫秒）；Worker 冷啟動用
    holdScroll: 6000,     // 使用者自己捲過之後，幾毫秒內不搶畫面
    /* 停在哪裡：存進設定的哪一格。設成 '' 就不記。
       這一格要加進 ST321 的 defaults（唯一欄位清單），不要另外開一個
       localStorage key——不然匯出備份的時候會漏掉，換一台裝置就沒了。 */
    bookmarkKey: 'ttsMark',
    keyFor: null,         // fn(unit) -> string  這一句在這一頁的身分證（畫線／書籤用同一把）
    labels: {
      bar: '朗讀中', buffering: '緩衝中…', prev: '上一句', next: '下一句',
      pause: '暫停', resume: '繼續', stop: '停止', follow: '自動捲動',
      resumeFrom: '從上次停的地方繼續（第 {n} 句）',
      startOver: '從頭開始讀',
      followOn: '朗讀時自動捲動', followOff: '不自動捲動，畫面由你控制',
      fallback: '真人語音連不上，改用裝置語音',
      nosupport: '這台裝置不支援朗讀'
    },
    media: null,          // { artist, album, icon } 鎖屏／耳機／車機上顯示什麼
    settings: null,       // { get: fn -> {human,voice,rate,follow}, save: fn }
    elFor: null,          // fn(unit) -> DOM element | null
    stillHere: null,      // fn(scope) -> bool   還在同一頁嗎
    clean: null,          // fn(text) -> text    App 專屬的朗讀前清理
    toast: null,          // fn(msg)
    onItem: null          // fn(index, unit)     每換一句回呼（選用）
  };

  var C = null;                       // 生效中的設定
  var SPK = { on: false, tok: 0 };    // 播放狀態
  var PL = null;                      // 串流佇列
  var AUP = null;                     // 兩個 <audio> 輪流用
  var LAST = [];                      // 目前標示中的元素
  var SAY = [];                       // 展開後的破音字表
  var BAR = null;
  /* -rf1105（互動聖經 v2.60 朗讀升級）：雲端失敗回復、看門狗、睡前定時 */
  var DOWN = 0;                       // 雲端暫停到什麼時候（失敗後 20 秒內，沒有快取的段落直接改裝置語音）
  var NATIVE_STOP = null;             // 目前這一句若正在用裝置語音，可以用它收掉
  var WD2 = null;                     // 看門狗：音檔放完卻沒觸發 ended 時，依實際長度推進
  var SLEEP = { mode: 0, mins: [0, 15, 30, 60], t: 0, iv: 0 };

  /* ── 小工具 ────────────────────────────────────────────────────────── */

  function ext(a, b) { for (var k in b) if (b.hasOwnProperty(k)) a[k] = b[k]; return a; }
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function set() { return (C && C.settings && C.settings.get && C.settings.get()) || {}; }
  function save() { if (C && C.settings && C.settings.save) C.settings.save(); }
  function toast(m) { if (C && C.toast) C.toast(m); }
  function L(k) { return (C && C.labels && C.labels[k]) || DEF.labels[k] || ''; }

  function voiceName() {
    var s = set(), v = C.voices[s.voice] || C.voices[C.defaultVoice];
    if (!v) { for (var k in C.voices) { v = C.voices[k]; break; } }
    return v ? v.name : '';
  }
  function rateAttr() {
    var r = set().rate || 0;
    return (r >= 0 ? '+' : '') + (r * 5) + '%';
  }

  /* ── 破音字表：繁體 pattern 自動展開簡體 ──────────────────────────────
   * 學神神學的教訓：SAYFIX 全是繁體 pattern，簡體模式下畫面文字已經是簡體，
   * 整張表比對不到——902 處校正有 733 處對簡體讀者完全失效。
   * 核心在這裡做掉，App 只要給一張繁→簡單字表（make_scmap.py 本來就有）。
   * ------------------------------------------------------------------- */

  /* C.t2s 可以是一張單字表 {繁:簡}，也可以是宿主自己的轉換函式（詞組表那種）。 */
  function t2s(str) {
    if (!C.t2s) return str;
    if (typeof C.t2s === 'function') { try { return C.t2s(str); } catch (e) { return str; } }
    var out = '', i;
    for (i = 0; i < str.length; i++) out += (C.t2s[str.charAt(i)] || str.charAt(i));
    return out;
  }

  /* 這裡有一個很容易漏掉的坑。
   *
   * 有些規則的 pattern 繁簡同形，但**替代字不同形**——例如
   *
   *     重生 → 蟲生（繁）    重生 → 虫生（簡）
   *
   * 兩條都加的話，pattern 一模一樣，先加的那一條永遠先換掉，
   * 後面那一條再也找不到東西。簡體讀者拿到的就是「蟲生」——
   * 唸得出來，但那是繁體字混進簡體版裡。
   *
   * 所以要知道現在是繁是簡。C.script 給了就只產那一套；
   * 沒給就兩套都產（舊行為，不會弄壞既有的 App）。
   * 切換語言之後記得叫一次 TTS321.rebuildSay()。
   * ------------------------------------------------------------------- */

  function script() {
    if (!C || !C.script) return '';
    try { return typeof C.script === 'function' ? C.script() : C.script; }
    catch (e) { return ''; }
  }

  function buildSay() {
    SAY = [];
    var seen = {}, sc = script();
    function add(re, to) {
      var k = String(re) + '\u0000' + to;
      if (seen[k]) return;
      seen[k] = 1; SAY.push([re, to]);
    }
    function toSC(re, to) {
      var srcS = t2s(re.source), toS = t2s(to);
      return [new RegExp(srcS, re.flags || 'g'), toS];
    }
    for (var i = 0; i < (C.say || []).length; i++) {
      var pair = C.say[i], re = pair[0], to = pair[1], v;
      if (sc === 'sc' && C.t2s && re instanceof RegExp) {
        v = toSC(re, to); add(v[0], v[1]);          // 簡體版只要簡體那一套
        continue;
      }
      add(re, to);
      if (sc === 'tc') continue;                    // 繁體版只要繁體那一套
      if (C.t2s && re instanceof RegExp) {          // 不知道是哪一套：兩套都上
        v = toSC(re, to);
        if (v[0].source !== re.source || v[1] !== to) add(v[0], v[1]);
      }
    }
  }

  /* ── 送去合成之前的整理 ───────────────────────────────────────────── */

  function sanitize(t) {
    t = String(t == null ? '' : t).replace(/<[^>]+>/g, ' ');
    t = t.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&')
         .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"');
    if (C.clean) t = C.clean(t);                    // App 專屬清理（原文、括號出處…）
    for (var i = 0; i < SAY.length; i++) t = t.replace(SAY[i][0], SAY[i][1]);
    t = t.replace(/\s+([，。！？；、,.!?;])/g, '$1');
    return t.replace(/\s{2,}/g, ' ').replace(/^\s+|\s+$/g, '');
  }

  function chunks(t) {
    t = sanitize(t);
    if (!t) return [];
    var out = [], buf = '', i, ch, cfg = C.chunk;
    for (i = 0; i < t.length; i++) {
      ch = t.charAt(i); buf += ch;
      if (cfg.punct.indexOf(ch) >= 0 && buf.length >= cfg.min) { out.push(buf); buf = ''; }
    }
    if (buf.replace(/^\s+|\s+$/g, '')) out.push(buf);
    var fin = [];
    for (i = 0; i < out.length; i++) {
      var s = out[i];
      while (s.length > cfg.max) { fin.push(s.slice(0, cfg.max)); s = s.slice(cfg.max); }
      if (s) fin.push(s);
    }
    return fin.length ? fin : [t];
  }

  /* ── 原文（希伯來文／希臘文）只唸一遍 ──────────────────────────────
   * 中文語音唸不出原文。後面若跟著括號裡的拼音，就只唸那個拼音；
   * 沒有拼音就整段略過。略過之後還要把「原文是（）。」這種懸在半空的
   * 括號與接續詞一起收乾淨——不收的話會唸成「原文是　。」。
   *
   * 這一段本來只在創世記 App 裡；啟示錄那一版只把希臘文拿掉，
   * 留下一對空括號。收進核心之後兩邊都對。
   * ------------------------------------------------------------------ */

  var ORIG_CH = '\u0590-\u05FF\u0370-\u03FF\u1F00-\u1FFF';
  var ORIG_RUN = '[' + ORIG_CH + '][' + ORIG_CH + '\\s\'\u2019\\-\u05be\u05f3\u05f4\u00b7]*';
  var RE_ORIG_ROMAN = new RegExp(
    ORIG_RUN + '\\s*[（(]\\s*([A-Za-z][A-Za-z\'\u2019\u0101\u0113\u012b\u014d\u016b\\- ]*)\\s*[）)]', 'g');
  var RE_ORIG_RUN = new RegExp(ORIG_RUN, 'g');

  function stripOriginal(t) {
    t = String(t == null ? '' : t);
    t = t.replace(RE_ORIG_ROMAN, ' $1 ').replace(RE_ORIG_RUN, '\u0000');
    t = t.replace(/[（(]\s*\u0000\s*[）)]/g, '\u0000');
    t = t.replace(/[是叫作為的]?\s*\u0000\s*(?=[，。；、！？])/g, '');
    t = t.replace(/\s*\u0000\s*/g, ' ');
    return t.replace(/[（(]\s*[）)]/g, ' ');
  }

  /* 送去合成的字 ≠ 畫面上的字。
     畫面要留著原文、書名號、8:28 這些；送去唸的要換成「八章二十八節」。
     核心在這裡統一做，宿主只要給畫面上的字就好——
     否則每個 App 都要自己記得先 sanitize 一次，漏掉就整段原文照著亂唸。 */
  function speechText(u) {
    if (typeof u === 'string') return sanitize(u);
    if (u._s == null) u._s = sanitize(u.t);
    return u._s;
  }

  /* ── IndexedDB 音檔快取 ───────────────────────────────────────────── */

  function db(cb) {
    try {
      if (!window.indexedDB) return cb(null);
      var r = indexedDB.open(C.db, 1);
      r.onupgradeneeded = function () {
        try {
          if (!r.result.objectStoreNames.contains(C.store)) r.result.createObjectStore(C.store);
        } catch (e) {}
      };
      r.onsuccess = function () { cb(r.result); };
      r.onerror = function () { cb(null); };
    } catch (e) { cb(null); }
  }

  function cacheGet(k, cb) {
    db(function (d) {
      if (!d) return cb(null);
      try {
        var q = d.transaction(C.store).objectStore(C.store).get(k);
        q.onsuccess = function () { cb(q.result || null); };
        q.onerror = function () { cb(null); };
      } catch (e) { cb(null); }
    });
  }

  function cachePut(k, blob) {
    db(function (d) {
      if (!d) return;
      try { d.transaction(C.store, 'readwrite').objectStore(C.store).put(blob, k); } catch (e) {}
    });
  }

  function cacheCount(cb) {
    db(function (d) {
      if (!d) return cb(0);
      try {
        var q = d.transaction(C.store).objectStore(C.store).count();
        q.onsuccess = function () { cb(q.result || 0); };
        q.onerror = function () { cb(0); };
      } catch (e) { cb(0); }
    });
  }

  /* 這幾段已經下載了幾段？——一次交易查完，不逐段開連線。
     用在「預先下載」按鈕上：進頁時要能說出「已有 12/45」。 */
  function cacheHave(units, cb) {
    units = units || [];
    if (!units.length) return cb(0, 0);
    var pre = voiceName() + '|' + rateAttr() + '|';
    db(function (d) {
      if (!d) return cb(0, units.length);
      try {
        var st = d.transaction(C.store).objectStore(C.store);
        var n = 0, done = 0, i;
        for (i = 0; i < units.length; i++) {
          (function (u) {
            var k = pre + speechText(u);
            var q = st.getKey ? st.getKey(k) : st.count(k);
            q.onsuccess = function () {
              if (q.result !== undefined && q.result !== 0) n++;
              if (++done === units.length) cb(n, units.length);
            };
            q.onerror = function () { if (++done === units.length) cb(n, units.length); };
          })(units[i]);
        }
      } catch (e) { cb(0, units.length); }
    });
  }

  function cacheClear(cb) {
    db(function (d) {
      if (!d) return cb && cb();
      try {
        var q = d.transaction(C.store, 'readwrite').objectStore(C.store).clear();
        q.onsuccess = function () { cb && cb(); };
        q.onerror = function () { cb && cb(); };
      } catch (e) { cb && cb(); }
    });
  }

  /* ── 取音檔：快取 → Worker（退避重試）───────────────────────────────
   * 領導力 App 的教訓：一個 session 裡「只有第一次」會失敗，換語言再換回來就好——
   * 那是 Worker 冷啟動的指紋，不是哪個語音的 bug。解法是開機預熱 ＋ 退避重試。
   * ------------------------------------------------------------------- */

  function post(text, quick) {
    var ctrl = null, timer = null;
    try { if (window.AbortController) ctrl = new AbortController(); } catch (e) {}
    if (ctrl) timer = setTimeout(function () { try { ctrl.abort(); } catch (e) {} }, quick ? 6000 : 15000);
    function clr() { if (timer) { clearTimeout(timer); timer = null; } }
    return fetch(C.worker, {
      signal: ctrl ? ctrl.signal : undefined,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        voice: voiceName(), rate: rateAttr(),
        sil: C.sil.s, silc: C.sil.c, sile: C.sil.e, text: text
      })
    }).then(function (res) {
      if (!res.ok) throw new Error('TTS ' + res.status);
      return res.blob();
    }).then(function (b) { clr(); return b; }, function (e) { clr(); throw e; });
  }

  function fetchAudio(piece, quick, bulk) {
    var key = voiceName() + '|' + rateAttr() + '|' + piece;
    return new Promise(function (resolve, reject) {
      cacheGet(key, function (hit) {
        if (hit) return resolve(hit);
        /* 剛失敗過的 20 秒內，沒有快取的段落不再等待，立刻讓呼叫端改用裝置語音（整課預先下載不受影響） */
        if (!bulk && Date.now() < DOWN) return reject(new Error('cloud paused'));
        var n = 0, tries = quick ? 2 : C.retry.length + 1;
        function attempt() {
          post(piece, quick && !bulk).then(function (blob) {
            cachePut(key, blob); resolve(blob);
          }, function (err) {
            n++;
            if (n >= tries) { if (!bulk) DOWN = Date.now() + 20000; return reject(err); }
            var wait = C.retry[n - 1] || 800;
            setTimeout(attempt, wait);
          });
        }
        attempt();
      });
    });
  }

  /* 開機就先戳一下，把冷啟動的代價吃在使用者按下播放之前 */
  function warmUp() {
    if (!C || !C.worker) return;
    /* 離線時不必預熱——Worker 也連不上，只會在主控台留下一筆紅字 */
    try { if (navigator.onLine === false) return; } catch (e) {}
    try { post('.').then(function () {}, function () {}); } catch (e) {}
  }

  /* ── 兩個 <audio> 輪流接力 ────────────────────────────────────────── */

  var SILENT = 'data:audio/mp3;base64,//uQxAAAAAAAAAAAAAAAAAAAAAAAWGluZwAAAA8AAAACAAACcQCA';

  function pair() {
    if (!AUP) {
      AUP = [];
      for (var i = 0; i < 2; i++) {
        var a = new Audio();
        a.preload = 'auto'; a.loop = false;
        a.setAttribute('playsinline', '');
        a.addEventListener('play', function () { mediaState('playing'); });
        a.addEventListener('pause', function () { if (!SPK.on) mediaState('paused'); });
        AUP.push(a);
      }
    }
    return AUP;
  }

  /* ── MediaSession（鎖屏控制）與 Wake Lock ─────────────────────────── */

  var wake = null;

  /* 鎖屏上的封面：宿主沒指定就用頁面自己的 apple-touch-icon／icon */
  function appIcon() {
    if (C.media && C.media.icon) return C.media.icon;
    try {
      var l = document.querySelector('link[rel="apple-touch-icon"], link[rel="icon"]');
      return (l && l.getAttribute('href')) || '';
    } catch (e) { return ''; }
  }

  /* Wake Lock 會被系統收回——螢幕一鎖就收，分頁一藏也收。
     收回之後 wake 這個變數還在，看起來像還握著，其實早就沒了。
     所以要看 released，而且回到前景時要再要一次。 */
  function wakeGet() {
    try {
      if (!navigator.wakeLock || !navigator.wakeLock.request) return;
      if (wake && !wake.released) return;
      navigator.wakeLock.request('screen').then(function (w) {
        wake = w;
        try { w.addEventListener('release', function () { wake = null; }); } catch (e) {}
      }, function () { wake = null; });
    } catch (e) {}
  }

  /* 鎖屏上要看得到「唸到哪裡了」。每換一句就更新一次。 */
  function mediaNow(k, total) {
    try {
      if (!navigator.mediaSession) return;
      var md = navigator.mediaSession.metadata;
      if (md && total) md.artist = (C.media && C.media.artist ? C.media.artist + '　·　' : '') +
                                   '第 ' + (k + 1) + ' / ' + total + ' 句';
      if (navigator.mediaSession.setPositionState) {
        navigator.mediaSession.setPositionState({
          duration: total || 0, position: Math.min(k, total || 0), playbackRate: 1
        });
      }
    } catch (e) {}
  }

  function mediaSetup(title) {
    try {
      if (!navigator.mediaSession || !window.MediaMetadata) return;
      var m = C.media || {}, ic = appIcon();
      navigator.mediaSession.metadata = new window.MediaMetadata({
        title: title || L('bar'),
        artist: m.artist || '',
        album: m.album || '',
        artwork: ic ? [{ src: ic, sizes: '180x180', type: 'image/png' }] : []
      });
      navigator.mediaSession.setActionHandler('play', function () { if (SPK.pause) togglePause(); });
      navigator.mediaSession.setActionHandler('pause', function () { if (!SPK.pause) togglePause(); });
      navigator.mediaSession.setActionHandler('stop', stop);
      navigator.mediaSession.setActionHandler('previoustrack', function () { step(-1); });
      navigator.mediaSession.setActionHandler('nexttrack', function () { step(1); });
      /* 車機／耳機只給快轉鍵的，也讓它當上下一句用 */
      navigator.mediaSession.setActionHandler('seekbackward', function () { step(-1); });
      navigator.mediaSession.setActionHandler('seekforward', function () { step(1); });
    } catch (e) {}
    wakeGet();
  }

  function mediaState(s) {
    try { if (navigator.mediaSession) navigator.mediaSession.playbackState = s; } catch (e) {}
  }

  function wakeRelease() {
    try { if (wake) { wake.release(); wake = null; } } catch (e) {}
  }

  /* ── 背景播放的看門狗 ─────────────────────────────────────────────
   * 接力本身是靠 <audio> 的 ended 事件走的，不靠計時器，所以切到背景
   * 之後計時器被節流也不會斷。真正會斷的是另外三件事：
   *
   *   ① iOS 只認「手勢當下」play() 過的元素。兩個播放器輪流接力，
   *      其中一個沒被解鎖的話，在前景看不出來（使用者的觸碰隨時在解鎖），
   *      一切到背景就只有一半的句子出得了聲。
   *      → play() 那一刻兩個都餵一段無聲檔解鎖（這一段本來就有）。
   *
   *   ② 電話、Siri、鬧鐘打斷之後，元素被系統按了暫停，而且不會自己回來。
   *      畫面上還顯示「朗讀中」，耳機裡什麼都沒有。
   *
   *   ③ 切到背景的那一瞬間剛好在換句，新元素的 play() 被擋掉。
   *
   * ②③ 的指紋一模一樣：**我們認為正在播，可是元素是停的**。
   * 所以不必分辨是哪一種，看到這個狀態就推一下。
   *
   * 每秒一次。背景節流會把它拉長到幾秒一次——那正好，反正是救援，
   * 不是主線。
   * ------------------------------------------------------------------- */

  var WD = null;

  function current() {
    try { return PL ? pair()[PL.cur] : null; } catch (e) { return null; }
  }

  function nudge() {
    if (!SPK.on || SPK.pause || SPK.buffering) return;
    var a = current();
    if (!a || !a.src || a.ended) return;
    if (!a.paused) { SPK.stall = 0; return; }
    SPK.stall = (SPK.stall || 0) + 1;
    /* 連續推了十幾秒還是不動，就別再推了——再推下去只是在主控台刷紅字。
       使用者回到前景按一下播放鍵，一切照常。 */
    if (SPK.stall > 15) return;
    try { var p = a.play(); if (p && p['catch']) p['catch'](function () {}); } catch (e) {}
    mediaState('playing');
  }

  function watch(on) {
    try { if (WD) { clearInterval(WD); WD = null; } } catch (e) {}
    if (on) { try { WD = setInterval(nudge, 1000); } catch (e) {} }
  }

  var bgBound = false;
  function bindBackground() {
    if (bgBound) return;
    bgBound = true;
    try {
      document.addEventListener('visibilitychange', function () {
        if (document.hidden) return;
        if (!SPK.on || SPK.pause) return;
        wakeGet();        // 藏起來的時候被系統收回了，回來要再要一次
        SPK.stall = 0;    // 回到前景重新給它機會
        nudge();
      });
    } catch (e) {}
  }

  /* ── 逐句標示與跟讀 ───────────────────────────────────────────────
   * 手動捲動偵測不可以用 scroll 事件——自己的 smooth scroll 會觸發它，
   * 於是「使用者捲過了」永遠成立，跟讀就再也不動了。改聽真正的輸入意圖事件。
   * ------------------------------------------------------------------- */

  function clearMark() {
    for (var i = 0; i < LAST.length; i++) {
      try { LAST[i].classList.remove('spk-now'); } catch (e) {}
    }
    LAST = [];
  }

  function mark(unit) {
    if (!unit || !PL) return;
    if (C.stillHere && !C.stillHere(PL.scope)) return;   // 不在這一頁就不動畫面
    clearMark();
    var els = C.elFor ? C.elFor(unit) : (unit.el || null);
    if (!els) return;
    if (!(els instanceof Array)) els = [els];
    if (!els.length) return;

    /* 收起來的摺疊區塊，讀到就打開 */
    try {
      var dt = els[0].closest && els[0].closest('details');
      if (dt && !dt.open) dt.open = true;
    } catch (e) {}

    for (var i = 0; i < els.length; i++) els[i].classList.add('spk-now');
    LAST = els;

    if (set().follow === 0) return;
    if (Date.now() < (SPK.hold || 0)) return;
    try { els[0].scrollIntoView({ behavior: 'smooth', block: 'center' }); }
    catch (e) { try { els[0].scrollIntoView(); } catch (e2) {} }
  }

  function bindIntent() {
    var evs = ['wheel', 'touchstart', 'touchmove', 'pointerdown'];
    for (var i = 0; i < evs.length; i++) {
      window.addEventListener(evs[i], function () {
        if (SPK.on) SPK.hold = Date.now() + C.holdScroll;
      }, { passive: true });
    }
    window.addEventListener('keydown', function (e) {
      if (!SPK.on) return;
      var k = e.key;
      if (k === 'ArrowUp' || k === 'ArrowDown' || k === 'PageUp' || k === 'PageDown' ||
          k === 'Home' || k === 'End' || k === ' ') SPK.hold = Date.now() + C.holdScroll;
    });
  }

  /* 畫面重繪之後把標示點回原位。
     畫線／換色／寫筆記都會整個重繪，舊元素失效，不重綁就再也標不回來。 */
  function rebind() {
    if (!SPK.on || !PL) return;
    var u = PL.units[PL.i];
    if (!u) return;
    var hold = SPK.hold;
    SPK.hold = Date.now() + 1;      // 重綁不搶畫面
    mark(u);
    SPK.hold = hold;
  }

  /* ── 控制列 ───────────────────────────────────────────────────────── */

  function drawBar() {
    if (!SPK.on) { if (BAR) { BAR.parentNode && BAR.parentNode.removeChild(BAR); BAR = null; } return; }
    if (!BAR) {
      BAR = document.createElement('div');
      BAR.id = 'spkbar'; BAR.className = 'spkbar';
      document.body.appendChild(BAR);
      BAR.addEventListener('click', function (e) {
        var a = e.target.getAttribute && e.target.getAttribute('data-a');
        if (a === 'prev') step(-1);
        else if (a === 'next') step(1);
        else if (a === 'pause') togglePause();
        else if (a === 'stop') stop();
        else if (a === 'follow') toggleFollow();
        else if (a === 'sleep') sleepCycle();
      });
    }
    var st = SPK.buffering ? '<span class="pv">' + esc(L('buffering')) + '</span>'
      : (SPK.total ? '<span class="pv">' + ((SPK.i || 0) + 1) + '/' + SPK.total + '</span>' : '');
    /* 只要這一輪真的標示得到畫面上的元素，就該有「跟讀」開關——
       同一支 App 可能一頁有句子結構、另一頁沒有（整頁唸完那種），
       所以要問這一輪的第一個單位，不是問宿主有沒有給 elFor。 */
    var canFollow = false;
    try {
      var u0 = PL && PL.units && PL.units[0];
      if (u0) {
        var e0 = C.elFor ? C.elFor(u0) : u0.el;
        canFollow = !!(e0 && (!(e0 instanceof Array) || e0.length));
      }
    } catch (e) { canFollow = false; }
    var fol = canFollow
      ? '<button data-a="follow" class="' + (set().follow === 0 ? '' : 'on') + '" title="' +
        esc(L('follow')) + '">' + (set().follow === 0 ? '⇕' : '⇳') + '</button>' : '';
    BAR.innerHTML = '<span class="dot"></span><b>' + esc(SPK.title) + '</b>' + st +
      '<button data-a="prev" title="' + esc(L('prev')) + '">⏮</button>' +
      '<button data-a="pause" title="' + esc(SPK.pause ? L('resume') : L('pause')) + '">' +
      (SPK.pause ? '▶' : '⏸') + '</button>' +
      '<button data-a="next" title="' + esc(L('next')) + '">⏭</button>' +
      fol +
      '<button data-a="sleep" title="' + esc(sleepMsg(SLEEP.mins[SLEEP.mode] || 0)) + '" class="' + (SLEEP.mode ? 'on' : '') + '">⏲' + (SLEEP.mode ? '<small>' + SLEEP.mins[SLEEP.mode] + '</small>' : '') + '</button>' +
      '<button data-a="stop" title="' + esc(L('stop')) + '">✕</button>';
  }

  /* ── 串流播放 ─────────────────────────────────────────────────────── */

  function pump() {
    if (!PL || PL.tok !== SPK.tok) return;
    var end = Math.min(PL.units.length, Math.max(C.preStart, PL.i + 1 + C.preAhead));
    for (var k = PL.i; k < end && PL.running < C.parallel; k++) {
      if ((PL.try[k] || 0) < 3) {
      if (Date.now() < DOWN && k !== (PL.need != null ? PL.need : PL.i)) continue;   /* 雲端暫停中：只替現在要唸的那一句試 */
      grab(k);
    }
    }
  }

  function grab(k) {
    if (!PL || PL.tok !== SPK.tok) return;
    if (PL.blobs[k] || PL.pend[k]) return;
    PL.pend[k] = 1; PL.running++;
    var my = SPK.tok;
    fetchAudio(speechText(PL.units[k]), k === (PL.need != null ? PL.need : PL.i) || PL.fail > 0).then(function (b) {
      if (PL && PL.tok === my) PL.blobs[k] = b;
    }, function () {
      if (PL && PL.tok === my) { PL.fail++; PL.try[k] = (PL.try[k] || 0) + 1; }
    })['then'](function () {
      if (!PL || PL.tok !== my) return;
      PL.pend[k] = 0; PL.running--;
      var n = 0;
      for (var i = 0; i < PL.blobs.length; i++) if (PL.blobs[i]) n++;
      SPK.prep = n;
      drawBar(); pump();
    });
  }

  function playAt(k) {
    if (!PL || PL.tok !== SPK.tok) return;
    if (NATIVE_STOP) { var ns0 = NATIVE_STOP; NATIVE_STOP = null; ns0(); }
    if (k >= PL.units.length) return stop({ done: true });
    var b = PL.blobs[k];
    if (!b) {
      if (Date.now() < DOWN && PL.pend[k]) PL.try[k] = 3;   /* 雲端剛判定失敗：還在等的這一句也不再等 */
      if ((PL.try[k] || 0) >= 3) {          // 這一段雲端抓不到：改用裝置語音唸這一句，唸完再回雲端
        return nativeUnit(k);
      }
      PL.need = k;
      SPK.buffering = true; SPK.i = k; drawBar(); pump();
      return setTimeout(function () { playAt(k); }, 150);
    }
    /* 還在緩衝的時候按了暫停：音檔一到就照放不誤，暫停等於沒按。
       使用者會以為是當掉了。 */
    if (SPK.pause) { SPK.buffering = false; PL.i = k; SPK.i = k; drawBar(); return; }
    SPK.buffering = false;
    PL.i = k; SPK.i = k;
    var els = pair(), a = els[PL.cur];
    PL.need = null; clearWd2();
    a.src = URL.createObjectURL(b);
    /* 看門狗：音檔放完卻沒有 ended（某些系統暫停了頁面）時，依實際長度（含語速）＋5 秒推進到下一句 */
    function armWd() {
      clearWd2();
      var d = a.duration;
      if (!(d > 0 && isFinite(d))) return;
      var left = Math.max(0, d - (a.currentTime || 0)) / (a.playbackRate || 1);
      WD2 = setTimeout(function () {
        WD2 = null;
        if (!PL || PL.tok !== SPK.tok || PL.i !== k || SPK.pause) return;
        if (!a.ended) { try { URL.revokeObjectURL(a.src); } catch (e) {} PL.cur = 1 - PL.cur; playAt(k + 1); }
      }, left * 1000 + 5000);
    }
    a.onplaying = armWd; a.onloadedmetadata = function () { if (!a.paused) armWd(); };
    a.onpause = clearWd2;
    a.onended = function () {
      clearWd2();
      if (!PL || PL.tok !== SPK.tok) return;
      try { URL.revokeObjectURL(a.src); } catch (e) {}
      PL.cur = 1 - PL.cur;
      playAt(k + 1);
    };
    a.onerror = function () {
      clearWd2();
      if (PL && PL.tok === SPK.tok) { PL.cur = 1 - PL.cur; playAt(k + 1); }
    };
    var p = a.play(); if (p && p['catch']) p['catch'](function () {});
    mark(PL.units[k]);
    mediaNow(k, PL.units.length);
    if (C.onItem) { try { C.onItem(k, PL.units[k]); } catch (e) {} }
    drawBar(); pump();
    var nb = PL.blobs[k + 1];
    if (nb) {
      var nx = els[1 - PL.cur];
      try { nx.src = URL.createObjectURL(nb); nx.load(); } catch (e) {}
    }
  }

  function waitAndStart() {
    var my = SPK.tok, st = (PL && PL.i) || 0;
    (function tick() {
      if (!PL || PL.tok !== my || !SPK.on) return;
      var ready = PL.blobs[st] && (PL.blobs[st + 1] || PL.units.length < st + 2);
      if (ready) return playAt(st);
      if (!PL.blobs[st] && (PL.try[st] || 0) >= 3 && window.speechSynthesis) return playAt(st);   /* 第一句雲端就連不上：逐句改用裝置語音，仍有逐句標示 */
      if (PL.fail >= 3 && !PL.blobs[st]) {
        var txt = [];
        for (var i = st; i < PL.units.length; i++) txt.push(PL.units[i].t);
        stop({ forget: true }); toast(L('fallback'));
        return native(txt.join('\n'));
      }
      setTimeout(tick, 120);
    })();
  }

  /* ── 裝置內建語音（離線／Worker 掛掉時的退路）──────────────────────── */

  function utter(t) {
    var u = new window.SpeechSynthesisUtterance(sanitize(t));
    u.lang = C.lang;
    u.rate = 0.94 + (set().rate || 0) * 0.05;
    try {
      var vs = speechSynthesis.getVoices(), base = C.lang.split('-')[0], v = null, i;
      for (i = 0; i < vs.length; i++) if (vs[i].lang.replace('_', '-') === C.lang) { v = vs[i]; break; }
      if (!v) for (i = 0; i < vs.length; i++) if (vs[i].lang.indexOf(base) === 0) { v = vs[i]; break; }
      if (v) u.voice = v;
    } catch (e) {}
    return u;
  }
  function native(t) {
    if (!window.speechSynthesis) return toast(L('nosupport'));
    try { speechSynthesis.cancel(); } catch (e) {}
    try { speechSynthesis.speak(utter(t)); } catch (e) {}
  }
  function clearWd2() { if (WD2) { try { clearTimeout(WD2); } catch (e) {} WD2 = null; } }

  /* 雲端這一句抓不到：只這一句改用裝置語音（仍逐句標示），唸完 playAt(k+1) 回到雲端；提示每輪只彈一次 */
  function nativeUnit(k) {
    if (!PL) return;
    if (!window.speechSynthesis) { PL.i = k; SPK.i = k; return playAt(k + 1); }
    var my = SPK.tok, done = false, tm = null;
    PL.i = k; SPK.i = k; PL.need = null; SPK.buffering = false; SPK.native = true;
    if (!SPK.toasted) { SPK.toasted = true; toast(L('fallback')); }
    mark(PL.units[k]);
    if (C.onItem) { try { C.onItem(k, PL.units[k]); } catch (e) {} }
    drawBar();
    var txt = speechText(PL.units[k]);
    function fin(cancelOnly) {
      if (done) return; done = true;
      if (tm) { clearTimeout(tm); tm = null; }
      NATIVE_STOP = null; SPK.native = false;
      if (cancelOnly) return;
      if (!PL || PL.tok !== my || !SPK.on) return;
      playAt(k + 1);
    }
    NATIVE_STOP = function () { if (done) return; fin(true); try { speechSynthesis.cancel(); } catch (e) {} };
    function guard() {
      tm = setTimeout(function () { if (done) return; if (SPK.pause) return guard(); fin(); }, Math.max(15000, txt.length * 480 / ((set().rate || 0) * 0.05 + 0.94)) + 10000);
    }
    try {
      var u = utter(txt);
      u.onend = function () { fin(); }; u.onerror = function () { fin(); };
      speechSynthesis.cancel(); speechSynthesis.speak(u);
      if (SPK.pause) speechSynthesis.pause();
      guard();
    } catch (e) { fin(); }
  }

  /* 睡前定時：關 → 15 → 30 → 60 分鐘 → 關。時間到淡出 5 秒再停（非自然結束，保留續讀位置，隔天按播放接續） */
  function sleepMsg(m) {
    var en = /^en/i.test(C.lang || ''), sc = window.__SCPAGE === 1;
    if (!m) return en ? 'Sleep timer off' : (sc ? '睡前定时：关' : '睡前定時：關');
    return en ? 'Sleep timer: stop in ' + m + ' min' : (sc ? '睡前定时：' + m + ' 分钟后停止' : '睡前定時：' + m + ' 分鐘後停止');
  }
  function sleepClear() {
    if (SLEEP.t) { clearTimeout(SLEEP.t); SLEEP.t = 0; }
    if (SLEEP.iv) { clearInterval(SLEEP.iv); SLEEP.iv = 0; try { var e2 = pair(); for (var i = 0; i < e2.length; i++) e2[i].volume = 1; } catch (e) {} }
    SLEEP.mode = 0;
  }
  function sleepCycle() {
    if (!SPK.on) return;
    var m = (SLEEP.mode + 1) % SLEEP.mins.length;
    if (SLEEP.t) { clearTimeout(SLEEP.t); SLEEP.t = 0; }
    SLEEP.mode = m;
    if (m) SLEEP.t = setTimeout(sleepFire, SLEEP.mins[m] * 60000);
    toast(sleepMsg(SLEEP.mins[m]));
    drawBar();
  }
  function sleepFire() {
    SLEEP.t = 0; SLEEP.mode = 0;
    if (!SPK.on) return;
    var els = pair(), n = 0;
    SLEEP.iv = setInterval(function () {
      n++;
      try { for (var i = 0; i < els.length; i++) els[i].volume = Math.max(0, 1 - n * 0.2); } catch (e) {}
      if (n >= 5) { clearInterval(SLEEP.iv); SLEEP.iv = 0; stop(); try { for (var j = 0; j < els.length; j++) els[j].volume = 1; } catch (e) {} }
    }, 1000);
  }

  /* ── 停在哪裡 ───────────────────────────────────────────────────────
   * 按停止多半不是「不要了」，是「先到這裡，等一下接著讀」。
   * 所以停止的時候要把位置留下來——而且要留在設定裡，跟著備份走，
   * 不要另外開一個 localStorage key（匯出的時候會漏掉，換一台裝置就沒了）。
   *
   * 留兩份：第幾句，加上那一句的身分證。
   *   · 只留第幾句 → 講義改過一次（多一段、少一段），第 37 句就不是原來那句
   *   · 只留身分證 → 宿主沒給 keyFor 的話什麼都沒有
   * 回來的時候先認身分證，認不出來才退回第幾句。
   * ------------------------------------------------------------------- */

  function unitKey(u) {
    if (!u) return '';
    if (C && C.keyFor) { try { return String(C.keyFor(u) || ''); } catch (e) { return ''; } }
    return String(u.key || u.id || '');
  }

  function bmSave() {
    if (!C || !C.bookmarkKey || !PL || !PL.units.length) return null;
    var i = Math.max(0, Math.min(PL.units.length - 1, PL.i || 0));
    var b = {
      scope: PL.scope || '', i: i, total: PL.units.length,
      key: unitKey(PL.units[i]), title: SPK.title || '', at: Date.now()
    };
    try { var s = set(); s[C.bookmarkKey] = b; save(); } catch (e) {}
    return b;
  }

  function bookmark(scope) {
    if (!C || !C.bookmarkKey) return null;
    var b = null;
    try { b = set()[C.bookmarkKey]; } catch (e) { b = null; }
    if (!b || typeof b.i !== 'number') return null;
    /* 同一支 App 有好幾頁，書籤只對得上自己那一頁。
       沒給 scope 就不挑——宿主自己知道它在問哪一頁。 */
    if (scope != null && String(scope) !== String(b.scope == null ? '' : b.scope)) return null;
    return b;
  }

  function clearBookmark() {
    if (!C || !C.bookmarkKey) return;
    try {
      var s = set();
      if (s[C.bookmarkKey] == null) return;
      s[C.bookmarkKey] = null;
      save();
    } catch (e) {}
  }

  function keyIndex(units, key) {
    key = String(key == null ? '' : key);
    if (!key) return -1;
    for (var i = 0; i < units.length; i++) if (unitKey(units[i]) === key) return i;
    return -1;
  }

  function bmIndex(units, b) {
    if (!b || !units || !units.length) return 0;
    var k = keyIndex(units, b.key);
    if (k >= 0) return k;
    k = parseInt(b.i, 10) || 0;
    return Math.max(0, Math.min(units.length - 1, k));
  }

  /* 這一輪要從第幾句起。三種說法，優先序由明確到含糊。 */
  function startIndex(units, opts) {
    var n = 0;
    if (opts.from != null && opts.from !== 'bookmark') n = parseInt(opts.from, 10) || 0;
    else if (opts.at != null) { n = keyIndex(units, opts.at); if (n < 0) n = 0; }
    else if (opts.resume || opts.from === 'bookmark') n = bmIndex(units, bookmark(opts.scope));
    if (n < 0) n = units.length + n;               // -1 = 最後一句
    return Math.max(0, Math.min(units.length - 1, n));
  }

  /* ── 對外 API ─────────────────────────────────────────────────────── */

  function play(units, opts) {
    if (!C) throw new Error('TTS321.init() 還沒呼叫');
    opts = opts || {};
    units = (units || []).filter(function (u) { return u && speechText(u); });
    if (!units.length) return;

    var st = startIndex(units, opts);
    if (!set().human) {
      /* 裝置語音沒有「第幾句」的概念，但「從第幾句開始」還是要算數——
         從 st 那一句起串起來唸就好。 */
      var txt = [];
      for (var i = st; i < units.length; i++) txt.push(units[i].t);
      return native(txt.join('\n'));
    }
    stop();
    DOWN = 0;                       // 按 ▶ 開新一輪：歸零，重新試雲端
    var my = ++SPK.tok;
    SPK = {
      on: true, pause: false, tok: my, i: st, prep: 0,
      total: units.length, title: opts.title || L('bar'), hold: 0
    };
    PL = {
      tok: my, units: units, blobs: [], pend: [], try: [], i: st, cur: 0,
      scope: opts.scope || null, fail: 0, running: 0
    };
    var els = pair(), k;
    for (k = 0; k < els.length; k++) {
      try { els[k].pause(); els[k].removeAttribute('src'); els[k].load(); } catch (e) {}
    }
    SPK.stall = 0;
    watch(true);
    /* iOS 只認手勢當下的 play()：趁這一刻把兩個播放器都解鎖。
       這一步是背景播放的命根子——少了它，切到背景之後只有一半的句子
       出得了聲，而且在前景永遠測不出來（使用者的觸碰隨時都在解鎖）。 */
    for (k = 0; k < els.length; k++) {
      try {
        els[k].src = SILENT;
        var p = els[k].play(); if (p && p['catch']) p['catch'](function () {});
      } catch (e) {}
    }
    setTimeout(function () {
      for (var i = 1; i < els.length; i++) { try { els[i].pause(); } catch (e) {} }
    }, 0);

    mediaSetup(SPK.title);
    drawBar();
    pump();
    waitAndStart();
  }

  function stop(opt) {
    opt = opt || {};
    /* 停止 ≠ 不要了。先把停在哪裡記下來，再收攤。
       真的讀完了（done）才把書籤清掉——不然下次點朗讀會從最後一句起唸。 */
    if (SPK.on && !opt.forget && !opt.done) bmSave();
    if (NATIVE_STOP) { var ns1 = NATIVE_STOP; NATIVE_STOP = null; ns1(); }
    clearWd2(); sleepClear();
    if (opt.done) clearBookmark();
    SPK.tok++; SPK.on = false; SPK.pause = false; SPK.buffering = false;
    SPK.stall = 0;
    watch(false);
    PL = null;
    try {
      var els = pair();
      for (var i = 0; i < els.length; i++) { els[i].pause(); els[i].onended = null; els[i].onerror = null; }
    } catch (e) {}
    try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {}
    wakeRelease();
    mediaState('paused');
    clearMark();
    drawBar();
  }

  function togglePause() {
    if (!SPK.on) return;
    SPK.pause = !SPK.pause;
    try {
      var a = pair()[PL ? PL.cur : 0];
      if (SPK.pause) a.pause();
      else if (!SPK.native) { var p = a.play(); if (p && p['catch']) p['catch'](function () {}); }
      if (SPK.native && window.speechSynthesis) { if (SPK.pause) speechSynthesis.pause(); else speechSynthesis.resume(); }
    } catch (e) {}
    SPK.stall = 0;
    if (SPK.pause) { bmSave(); wakeRelease(); }   // 暫停著被系統關掉，回來還找得到
    else {
      wakeGet();
      /* 緩衝中按過暫停的話，現在手上這個元素根本沒有 src——
         要從那一句重新排，不是對著空元素按播放。 */
      try { if (PL && !SPK.native && !pair()[PL.cur].src) playAt(PL.i); } catch (e) {}
    }
    mediaState(SPK.pause ? 'paused' : 'playing');
    drawBar();
  }

  /* 開始、暫停、停止要能各按各的，不能只有一顆「切換」。
     宿主的工具列上是三顆分開的按鈕，用 togglePause 去湊，
     會出現「按暫停卻繼續播」那種怎麼看都像壞掉的情形。 */

  function pausePlay() {
    if (SPK.on && !SPK.pause) togglePause();
    return !!SPK.pause;
  }

  function resumePlay() {
    if (SPK.on && SPK.pause) togglePause();
    return !!(SPK.on && !SPK.pause);
  }

  /* 從書籤（或指定的某一句）開始讀。
       playFrom(units)                → 接著上次停的地方
       playFrom(units, { from: 12 })  → 從第 13 句
       playFrom(units, { at: 'p7' })  → 從身分證是 p7 的那一句 */
  function playFrom(units, opts) {
    var o = ext({}, opts || {});
    if (o.from == null && o.at == null) o.resume = true;
    return play(units, o);
  }

  function step(d) {
    if (!SPK.on || !PL) return;
    if (NATIVE_STOP) { var ns2 = NATIVE_STOP; NATIVE_STOP = null; ns2(); }
    var k = Math.max(0, Math.min(PL.units.length - 1, PL.i + d));
    try { pair()[PL.cur].pause(); } catch (e) {}
    PL.cur = 1 - PL.cur;
    SPK.pause = false;
    playAt(k);
  }

  function toggleFollow() {
    var s = set();
    s.follow = (s.follow === 0) ? 1 : 0;
    save(); drawBar();
    toast(L(s.follow !== 0 ? 'followOn' : 'followOff'));
    if (s.follow !== 0) { SPK.hold = 0; rebind(); }
  }

  /* 整課預先下載：抓完就進 IndexedDB，之後離線也能聽 */
  function prefetch(units, onDone, onProgress) {
    units = units || [];
    var ok = 0, fail = 0, idx = 0, live = 0;
    if (!units.length) return onDone && onDone(0, 0);
    function next() {
      while (live < C.parallel && idx < units.length) {
        (function (u) {
          live++; idx++;
          fetchAudio(speechText(u), false, true).then(function () { ok++; }, function () { fail++; })['then'](function () {
            live--;
            if (onProgress) onProgress(ok + fail, units.length);
            if (ok + fail >= units.length) { if (onDone) onDone(ok, fail); }
            else next();
          });
        })(units[idx]);
      }
    }
    next();
  }

  /* ── 從畫面直接生出朗讀單元 ───────────────────────────────────────
   * 新 App 最花時間的一段，其實是「把內容切成句子，而且每一句要綁得到畫面上的
   * 元素」——沒有這一步就沒有逐句標示，也沒有跟讀。
   *
   * 這個函式就地把 root 底下的文字切成句子、包成 <span class="ms">，回傳
   * [{t, el}]。App 不必改自己的渲染方式，掛上去就有跟讀。
   *
   * 已經自己有句子結構的 App（像創世記講義的 span.ms[data-s]）不要用這個，
   * 直接給自己的 units 與 elFor 即可。
   * ------------------------------------------------------------------- */

  function fromDOM(root, opt) {
    opt = opt || {};
    var sel = opt.sel || 'p,li,h2,h3,h4,blockquote,td',
        punct = opt.punct || '。！？；!?',
        skip = opt.skip || '',
        minLen = opt.min || 1;
    if (!root) return [];

    var blocks = root.querySelectorAll(sel), units = [], seq = 0;

    for (var b = 0; b < blocks.length; b++) {
      var el = blocks[b];
      if (skip && el.closest && el.closest(skip)) continue;
      if (el.querySelector && el.querySelector(sel)) continue;   // 只取最內層，不重複唸
      if (el.getAttribute('data-noread') != null) continue;

      /* 已經包過就沿用，不要每次重切（重切會讓畫線之類的標記失效）*/
      var had = el.querySelectorAll('span.ms');
      if (had.length) {
        for (var h = 0; h < had.length; h++) {
          var ht = had[h].textContent.replace(/^\s+|\s+$/g, '');
          if (ht.length >= minLen) units.push({ t: ht, el: had[h], key: had[h].getAttribute('data-s') });
        }
        continue;
      }

      var txt = el.textContent;
      if (!txt || !txt.replace(/^\s+|\s+$/g, '')) continue;

      /* 切句：標點跟著前一句走 */
      var parts = [], buf = '', i, ch;
      for (i = 0; i < txt.length; i++) {
        ch = txt.charAt(i); buf += ch;
        if (punct.indexOf(ch) >= 0) { parts.push(buf); buf = ''; }
      }
      if (buf.replace(/^\s+|\s+$/g, '')) parts.push(buf);
      if (!parts.length) continue;

      /* 重建這個區塊的內容——只在這裡動 DOM，動完就不再動 */
      el.textContent = '';
      for (i = 0; i < parts.length; i++) {
        var sp = document.createElement('span');
        sp.className = 'ms';
        sp.setAttribute('data-s', String(seq));
        sp.textContent = parts[i];
        el.appendChild(sp);
        var pt = parts[i].replace(/^\s+|\s+$/g, '');
        if (pt.length >= minLen) units.push({ t: pt, el: sp, key: String(seq) });
        seq++;
      }
    }
    return units;
  }

  function init(cfg) {
    C = ext(ext({}, DEF), cfg || {});
    C.chunk = ext(ext({}, DEF.chunk), (cfg && cfg.chunk) || {});
    C.sil = ext(ext({}, DEF.sil), (cfg && cfg.sil) || {});
    C.labels = ext(ext({}, DEF.labels), (cfg && cfg.labels) || {});
    buildSay();
    bindIntent();
    bindBackground();
    if (cfg && cfg.warmUp !== false) setTimeout(warmUp, 1200);
    return API;
  }

  var API = {
    init: init,
    play: play,
    playFrom: playFrom,             /* 從書籤／指定段落開始 */
    fromDOM: fromDOM,
    stop: stop,
    pause: pausePlay,               /* 明確暫停（已經暫停就不動） */
    resume: resumePlay,             /* 明確繼續 */
    togglePause: togglePause,
    bookmark: bookmark,             /* 上次停在哪 → { scope, i, total, key, title, at } */
    saveBookmark: bmSave,
    clearBookmark: clearBookmark,
    canResume: function (scope) { return !!bookmark(scope); },
    indexOfKey: function (units, key) { return keyIndex(units || [], key); },
    step: step,
    toggleFollow: toggleFollow,
    rebind: rebind,
    prefetch: prefetch,
    warmUp: warmUp,
    chunks: chunks,
    sanitize: sanitize,
    rebuildSay: buildSay,           /* 繁簡切換之後叫一次 */
    stripOriginal: stripOriginal,
    cacheCount: cacheCount,
    cacheHave: cacheHave,
    cacheClear: cacheClear,
    nudge: nudge,                   /* 手動推一把（很少用得到；看門狗自己會推）*/
    isOn: function () { return !!SPK.on; },
    isPaused: function () { return !!SPK.pause; },
    index: function () { return PL ? PL.i : -1; },
    total: function () { return PL ? PL.units.length : 0; },
    voices: function () { return C ? C.voices : {}; },
    setVoice: function (k) { var s = set(); s.voice = k; save(); stop(); },
    version: '1.4.0'
  };
  return API;
})();

if (typeof module !== 'undefined' && module.exports) module.exports = TTS321;

/* ============================================================================
 * 321 App Core — 朗讀讀音表  say.js  v1.0.0
 * ----------------------------------------------------------------------------
 * ★ 這個檔案是 mk_say.py 從 say.tc.json 產生的。不要手改。
 *   要加規則就加在 say.tc.json，再跑一次 mk_say.py。
 *
 * 一共 91 條，預設開啟 80 條。
 *
 * 做法：把字換成同音而且沒有歧義的另一個字，再送去合成。
 * 畫面上的字一個都不會變——換的只是送進語音合成的那一份。
 *
 * 掛法：
 *     TTS321.init({ say: SAY321.rules(), t2s: SC_MAP, … });
 *
 * 這一卷自己的專名：
 *     say: SAY321.rules({ extra: [[/猶大書/g, '猶大書']] })
 *
 * 聽過之後要開／關某一條：
 *     SAY321.rules({ on: ['行傳'], off: ['天地'] })
 *
 * 語法：ES5，無相依。
 * ==========================================================================*/

var SAY321 = (function () {
  'use strict';

  /* [pattern, 替代字, 群組, 預設開不開, 拼音, 為什麼, 反例] */
  var T = [
    ["好憐憫", "號憐憫", "poly", 1, "hào lián mǐn", "好 hǎo（好壞）／hào（喜好）。彌迦書 6:8「喜愛慈悲」與「好憐憫」是同一件事——是愛好，不是好不好", []],
    ["撒都該", "撒督該", "poly", 1, "sā dū gāi", "都 dōu（都是）／dū（首都）。撒都該人的「都」是 dū，唸成 dōu 就變成「撒，都該」", []],
    ["米利都", "米利督", "name", 1, "mǐ lì dū", "都 dōu（都是）／dū（首都）。地名一律 dū。徒 20:15、提後 4:20", []],
    ["非斯都", "非斯督", "name", 1, "fēi sī dū", "都 dōu／dū。波求非斯都是巡撫的名字，使徒行傳 24 到 26 章整整三章都在講他", []],
    ["甚麼", "什麼", "kjv", 1, "shén me", "「甚」的第一讀音是 shèn（甚至、甚好），單看「甚麼」很容易唸成 shèn me", []],
    ["為甚", "為什", "kjv", 1, "wèi shén", "「為甚麼」被上一條切開時的補刀；也蓋到「為甚」單用", []],
    ["號筒", "耗筒", "poly", 1, "hào tǒng", "號 háo（哀號）／hào（號筒、記號）。七枝號筒是 hào。這一條只認「號筒」這個詞、不動單字——因為「哀號」剛好是 háo，動單字會把它一起改錯", []],
    ["吹號", "吹耗", "poly", 1, "chuī hào", "號 háo（哀號）／hào（吹號）。吹的那個號是 hào。同樣只認「吹號」這個詞，不動單字", []],
    ["訓誨", "訓惠", "poly", 1, "xùn huì", "誨 huì（教誨）。很容易被唸成 huǐ（後悔的悔）——那樣就從「教導」變成「懊悔」，意思整個翻過去", []],
    ["教誨", "教惠", "poly", 1, "jiào huì", "誨 huì 不是 huǐ（悔）。與「訓誨」在和合本裡是一組，箴言尤其密", []],
    ["悖逆", "背逆", "poly", 1, "bèi nì", "悖 bèi，常被唸成 bó。以色列人的悖逆是舊約的主線之一，出現得很密", []],
    ["剛愎", "剛必", "poly", 1, "gāng bì", "愎 bì 只有這一個讀音，但字太罕見，模型常唸成 fù（復）", []],
    ["重生", "蟲生", "poly", 1, "chóng shēng", "重 zhòng／chóng。重生是「再一次生」，唸成 zhòng shēng 就成了「很重地生」。約翰福音第三章整章靠這兩個字", []],
    ["應許", "英許", "poly", 1, "yīng xǔ", "應 yīng（答應、應許）／yìng（回應、應驗）。「應許」是神先開口，唸 yìng 就變成神在回話", []],
    ["降服", "祥服", "poly", 1, "xiáng fú", "降 jiàng（降下）／xiáng（降服）。「降服」是投降，不是降下來", []],
    ["降伏", "祥伏", "poly", 1, "xiáng fú", "降 jiàng／xiáng。「降伏」與「降服」同義，和合本兩種寫法都有，讀音一樣是 xiáng", []],
    ["數點", "屬點", "poly", 1, "shǔ diǎn", "數 shù（數目）／shǔ（一個一個數）。「數點百姓」是動作。《民數記》與《撒母耳記下》24 章", []],
    ["勝數", "勝屬", "poly", 1, "shèng shǔ", "數 shù（數目）／shǔ（數一數）。「多得不可勝數」的數是動詞", []],
    ["省察", "醒察", "poly", 1, "xǐng chá", "省 shěng（節省）／xǐng（反省）。「省察」是回頭看自己。林前 11:28", []],
    ["反省", "反醒", "poly", 1, "fǎn xǐng", "省 shěng（節省）／xǐng（反省）。講義裡談自我省察時常用", []],
    ["好施", "號施", "poly", 1, "hào shī", "好 hǎo／hào。提前 6:18「樂意供給人，甘心施捨」的「好施」是喜好，不是好不好", []],
    ["好客", "號客", "poly", 1, "hào kè", "好 hǎo／hào。羅 12:13「一味的款待客旅」，提前 3:2 作監督的要「樂意接待遠人」", []],
    ["好善", "號善", "poly", 1, "hào shàn", "好 hǎo／hào。提多書 1:8 作長老的資格「好善、莊重、公平」", []],
    ["好爭", "號爭", "poly", 1, "hào zhēng", "好 hǎo／hào。提前 3:3 說監督「不爭競」；「好爭競」是以爭競為樂", []],
    ["書卷", "書倦", "poly", 1, "shū juàn", "卷 juǎn（捲起來）／juàn（一卷書）。《啟示錄》第 5 章的書卷是名詞", []],
    ["案卷", "案倦", "poly", 1, "àn juàn", "卷 juǎn（捲起來）／juàn（一卷書）。但以理書 7:10「案卷都展開了」，是名詞", []],
    ["奉差", "奉拆", "poly", 1, "fèng chāi", "差 chā（差別）／chà（差不多）／chāi（差遣）。「奉差遣」是被打發出去", []],
    ["參孫", "申孫", "poly", 1, "shēn sūn", "參 cān（參加）／cēn（參差）／shēn（人參、參孫）。士師記 13–16 章整整四章", []],
    ["撒種", "灑種", "poly", 1, "sǎ zhǒng", "撒 sā（撒但、撒母耳）／sǎ（撒出去）。聖經裡「撒」開頭的人名太多，模型很容易一律唸 sā，撒種的比喻整段就歪了", []],
    ["撒在", "灑在", "poly", 1, "sǎ zài", "撒 sā（撒但）／sǎ（撒出去）。「撒在路旁」「撒在石頭地上」是動作", []],
    ["行傳", "形賺", "name", 1, "xíng zhuàn", "《使徒行傳》要唸成「使徒行ㄒㄧㄥˊ傳ㄓㄨㄢˋ」。兩個字都是破音：行 háng／xíng，傳 chuán／zhuàn。替代字刻意挑兩個沒有歧義的——「形」只有 xíng，「賺」只有 zhuàn。用「行賺」的話「行」還是可能被唸成 háng", []],
    ["髑髏", "獨樓", "name", 1, "dú lóu", "「髑髏地」——各各他。兩個字都罕見，連在一起模型幾乎一定卡住", []],
    ["贖愆", "贖牽", "name", 1, "shú qiān", "「贖愆祭」是利未記的五祭之一。愆 qiān，罕用字", []],
    ["愆尤", "牽尤", "name", 1, "qiān yóu", "愆 qiān，罕用字。「赦免我的愆尤」，詩篇裡常與「過犯」並用", []],
    ["燔祭", "凡祭", "name", 1, "fán jì", "利未記的第一祭。燔 fán，罕用字；唸不出來的話整卷利未記都在卡", []],
    ["哀慟", "哀痛", "name", 1, "āi tòng", "「哀慟的人有福了」（太 5:4）。慟 tòng 與「痛」同音，但字罕見", []],
    ["慟哭", "痛哭", "name", 1, "tòng kū", "慟 tòng，字罕見但與「痛」同音。「大聲慟哭」，先知書與福音書都常見", []],
    ["銀行", "銀航", "common", 1, "yín háng", "這是反過來的那一邊：行 háng。聖經裡不出現，但講義談理財、談交易的比喻時會有。航 háng 只有一個讀音", []],
    ["行列", "航列", "common", 1, "háng liè", "同上：行 háng。「站在行列中」。這兩條就是「行」讀 háng 的全部——其餘一律 xíng", []],
    ["看守", "堪守", "common", 1, "kān shǒu", "看 kàn（看見）／kān（看守）。「看守羊群」「看守園子」「看守的人」在聖經裡很密，全部是 kān。堪 kān 只有一個讀音", []],
    ["相貌", "象貌", "common", 1, "xiàng mào", "相 xiāng（互相）／xiàng（相貌）。撒上 16:7「人是看外貌」那一類段落會用到", []],
    ["寶藏", "寶葬", "common", 1, "bǎo zàng", "藏 cáng（收藏）／zàng（寶藏）。「將這寶貝放在瓦器裡」（林後 4:7）、「你的財寶在哪裡」——名詞的「藏」是 zàng", []],
    ["正月", "征月", "common", 1, "zhēng yuè", "正 zhèng（正確）／zhēng（正月）。出 12:2「這月要作你們的正月」，逾越節與節期的段落全部是 zhēng。這個字唸錯特別明顯", []],
    ["勉強", "勉搶", "common", 1, "miǎn qiǎng", "強 qiáng（強壯）／qiǎng（勉強）／jiàng（倔強）。太 5:41「有人強逼你走一里路」那一類段落會用到", []],
    ["率領", "帥領", "common", 1, "shuài lǐng", "率 lǜ（比率）／shuài（率領）。「率領百姓」「率領軍隊」在舊約歷史書裡很密。帥 shuài 只有一個讀音，字形字義也相近", []],
    ["將軍", "匠軍", "common", 0, "jiāng jūn", "將 jiāng（將要）／jiàng（將軍）。「將軍」是 jiàng，但「將」在聖經裡絕大多數是「將要」，而「將軍」又是常用詞，模型本來多半唸得對。先擱著，聽過再開", []],
    ["重新", "蟲新", "watch", 0, "chóng xīn", "讀音沒有疑問（chóng），但「重新」是常用詞，模型本來就唸得對。換成「蟲新」這個不存在的詞，反而可能讓它在中間頓一下。這一類要聽過再決定", []],
    ["應當", "英當", "watch", 0, "yīng dāng", "應 yīng／yìng。「應當」讀音沒有疑問，但它是常用詞，模型本來就唸得對；換掉常用詞有語調的代價", []],
    ["作樂", "作勒", "watch", 0, "zuò lè", "樂 lè（喜樂）／yuè（音樂）。「歡呼作樂」是喜樂，不是奏樂——但有些經節兩義都通", []],
    ["流血", "流穴", "watch", 0, "liú xuè", "血 xuè（書面）／xiě（口語）。讀經傳統唸 xuè，但這是風格不是對錯", []],
    ["朝見", "潮見", "watch", 0, "cháo jiàn", "朝 zhāo（早晨、今朝）／cháo（朝見、朝拜）。「朝見神」是上到主前", []],
    ["車乘", "車聖", "watch", 0, "chē shèng", "乘 chéng（乘坐）／shèng（一乘車，量詞）。「馬兵車乘」是在數戰車的數目", []],
    ["供物", "貢物", "watch", 0, "gòng wù", "供 gōng（供給、供應）／gòng（供奉、供物）。獻在壇上的是 gòng", []],
    ["更深", "耕深", "watch", 0, "gēng shēn", "更 gèng（更加）／gēng（三更半夜）。「夜更深了」說的是時辰，不是程度", []],
    ["得著", "德招", "watch", 0, "dé zháo", "兩個字都是破音：得 dé／de，著 zhe／zháo。台灣讀經傳統唸 dé zháo。「德」把第一個字釘死了，但「招」是一聲、「著」要的是二聲，不完全準——這一條要換到更好的替代字才值得開", []],
    ["纔", "才", "kjv", 1, "cái", "和合本的「纔」就是今天的「才」。這個字現在幾乎只出現在舊譯本裡", []],
    ["彀", "夠", "kjv", 1, "gòu", "「彀」就是今天的「夠」。林後 12:9「我的恩典彀你用的」", []],
    ["祇", "只", "kjv", 1, "zhǐ", "和合本用「祇」當「只」。注意它另有 qí 音（地祇），但和合本不用那個義", []],
    ["喫", "吃", "kjv", 1, "chī", "「喫」＝吃。舊版和合本通篇用它", []],
    ["傚", "效", "kjv", 1, "xiào", "「傚」就是今天的「效」。林前 11:1「你們該傚法我」", []],
    ["豫", "預", "kjv", 1, "yù", "「豫備」＝預備。《以賽亞書》「豫備主的路」", []],
    ["羣", "群", "kjv", 1, "qún", "「羣」就是今天的「群」。「羊羣」「一羣豬」，福音書裡很密", []],
    ["衆", "眾", "kjv", 1, "zhòng", "「衆」就是今天的「眾」。「衆人」「衆民」，舊版和合本通篇用它", []],
    ["麪", "麵", "kjv", 1, "miàn", "「細麪」的「麪」；素祭那一段整章都是", []],
    ["牀", "床", "kjv", 1, "chuáng", "「牀」就是今天的「床」。約 5:8「拿你的褥子走」，馬可版作「牀」", []],
    ["牠", "它", "kjv", 1, "tā", "指牲畜的第三人稱。這個字今天多數語音模型都不熟，會卡住", []],
    ["祂", "他", "kjv", 1, "tā", "指神的第三人稱。和合本本身不用這個字，但講義、詩歌與禱告詞裡很常見", []],
    ["祢", "你", "kjv", 1, "nǐ", "對神的第二人稱。和合本本身不用，但講義與詩歌常用。唸出來與「你」相同", []],
    ["毘", "琵", "name", 1, "pí", "和合本的「毘努伊勒」「毘斯迦」。這個字今天只在古籍裡出現，模型多半唸不出來", []],
    ["睚", "牙", "name", 1, "yá", "「睚魯的女兒」（可 5:22）。睚 yá，罕用字", []],
    ["忤", "五", "name", 1, "wǔ", "「以馬忤斯的路上」（路 24:13）。忤 wǔ，罕用字", []],
    ["弒", "士", "name", 1, "shì", "「弒君」「弒父」。弒 shì，很容易被唸成 shā（殺）——那樣意思還在，但聽起來像另一個字", []],
    ["([^西提])阿(?=[！。，、；：？」』）)\\s]|$)", "$1啊", "kjv", 1, "a", "和合本的呼喚語一律寫「阿」：「主阿」「耶和華阿」「我的神阿」。唸成 ā 會變成在叫一個名字，唸成「啊」才是在呼求。兩道限制：只在標點或句尾之前才換（「阿爸父」「亞比阿撒」不會被打到），而且前一個字不可以是「西」或「提」——不然「何西阿」會變成「何西啊」、「安提阿」會變成「安提啊」。這兩個是和合本裡唯二以「阿」收尾的專名。ES5 沒有後顧（lookbehind），所以用捕捉再放回去的寫法", []],
    ["罷(?=[！。，、；：？」』）)\\s]|$)", "吧", "kjv", 1, "ba", "和合本的語尾「罷」＝今天的「吧」：「去罷」「起來罷」。不換的話會唸成 bà（罷工的罷），聽起來像在罵人", []],
    ["撒下(?![0-9０-９:：篇章])", "灑下", "poly", 1, "sǎ xià", "同上。但「撒下」也是撒母耳記下的簡稱，「撒下12:1」不可以唸成「灑下」。所以後面接數字或章篇的時候就不換——經文出處本來就該由 REF321 先展開成口語，這一條是第二道保險", []],
    ["地(?=[方土業界極震區位步基獄球勢])", "帝", "common", 1, "dì", "地 dì（土地）／de（輕輕地）。後面接這幾個字的時候零風險：地方、地土、地業、地界、地極、地震、地區、地位、地步、地基、地獄、地球、地勢。為什麼零風險：副詞的「地」後面一定接動詞，而這幾個字沒有一個能當動詞開頭", ["輕輕地上升", "慢慢地下降", "靜靜地面對", "大大地說", "完全地順服"]],
    ["(^|[在的了這那從到往向與和於是之各當本此全大天土遍聖田陸高低平山荒外，。、；：！？「」『』（）\\s])地(?=[上下面帶點])", "$1帝", "common", 1, "dì", "「地上」「地下」「地面」是最高頻的三個，可是「上」「下」「面」都能當動詞開頭（上升、下降、面對），所以不能無條件換。改成看前面那個字：在地上、從地上、這地上、大地上、遍地上——前面是這些才換。為什麼不誤傷：「輕輕地」「慢慢地」「大大地」的前一個字是形容詞末字，一個都不在這張清單裡", ["輕輕地上升", "慢慢地下降", "靜靜地面對", "漸漸地上來", "默默地上路", "悄悄地下去", "深深地點頭"]],
    ["(^|[，。、；：！？「」『』（）\\s])地(?=[是要就必])", "$1帝", "common", 1, "dì", "「地是空虛混沌」（創 1:2）、「地要發生青草」（創 1:11）、「地就長出」、「地必」——這四種寫法裡的「地」是主語，一定是 dì。為什麼不誤傷：只在句首或標點之後才換，所以「慢慢地就好了」打不到", ["慢慢地就好了", "靜靜地是最好的", "輕輕地要放下"]],
    ["(天|土|大|全|遍|此|那|本|外|聖|田|耕|墳|營|產|各|當|陸|高|低|平|山|荒|草|旱|之)地(?=[，。、；：！？」』）的上中裡里都要是必就將也與和歸為\\s]|$)", "$1帝", "common", 1, "dì", "天地、土地、大地、全地、遍地、此地、那地、本地、聖地、田地、各地、當地、陸地、平地、山地、荒地、之地——前面對了還不夠，後面也要是標點、句尾或虛詞。為什麼要兩頭都看：「大大地說」「完全地順服」的中間剛好就是「大地」「全地」，只看前面會中彈", ["大大地說", "完全地順服", "全然地交託", "平平安安地回家", "高高興興地走", "大大地感謝"]],
    ["(^|[^覺曉記認懂省免樂使])得(?=[救勝贖福力蒙飽享罪])", "$1德", "common", 1, "dé", "得 dé（得到）／de（跑得快）／děi（你得去）。得救、得勝、得贖、得福、得力、得蒙、得飽、得享、得罪——後面接這些字是 dé。為什麼要看前面：「覺得」「曉得」「記得」「懂得」「省得」的「得」是輕聲，萬一後面剛好接上「福」「力」（覺得福氣、懂得力行）就會中彈，所以把這幾個字排除掉", ["覺得福氣滿滿", "曉得福音", "記得福氣", "省得罪人", "跑得快", "說得好", "看得見", "值不值得"]],
    ["(^|[^覺曉記認懂省免樂使])得(?=以|與神|生命|永生|安息|自由|潔淨|醫治|平安|榮耀|智慧|能力|幫助|釋放|稱義)", "$1德", "common", 1, "dé", "同上，只是這幾個要看兩個字才確定：得以、得與神、得生命、得永生、得安息、得自由、得潔淨、得醫治、得平安、得榮耀、得智慧、得能力、得幫助、得釋放、得稱義。這一組是福音的核心詞彙，唸成輕聲整句就散了", ["覺得平安", "曉得能力", "記得安息日", "懂得智慧", "值得記念"]],
    ["長(?=[子女老大進輩成高])", "掌", "common", 1, "zhǎng", "長 cháng（長久）／zhǎng（長大）。長子、長女、長老、長大、長進、長輩、長成、長高——這八個一定是 zhǎng。「長子」與「長老」是聖經裡最密的兩個詞，唸錯會一路錯到底。為什麼不誤傷：cháng 的搭配是長久、長遠、長存、長短，跟這張清單完全不重疊", ["身長四肘", "長方形", "長頸鹿", "長江"]],
    ["(生|成|增|兄|家|族|首|隊|市|校|船|年|師|滋|助|議|夫)長", "$1掌", "common", 1, "zhǎng", "生長、成長、增長、兄長、家長、族長、首長、隊長、年長、師長、滋長、百夫長、千夫長——前面接這些字一定是 zhǎng。百夫長與千夫長在福音書與使徒行傳裡很密。為什麼不誤傷：cháng 的前綴是悠、漫、延、修、狹，另一條處理，兩張清單沒有一個重疊", ["專長", "擅長", "身長", "特長"]],
    ["長(?=[久遠存短度闊夜期壽])", "常", "common", 1, "cháng", "長久、長遠、長存、長短、長度、長闊高深、長夜、長期、長壽——這些一定是 cháng。「長闊高深」（弗 3:18）特別要緊，那是保羅論基督的愛的四個字，唸成 zhǎng 整句就散了", ["長江", "長城", "長方形", "長頸鹿"]],
    ["(悠|漫|延|修|狹|細|冗)長", "$1常", "common", 1, "cháng", "悠長、漫長、延長、修長、狹長、細長、冗長——前面接這些字一定是 cháng。為什麼不誤傷：跟 zhǎng 的前綴清單（生、成、增、兄、家、族、首、隊）一個都不重疊", ["專長", "擅長", "身長", "特長"]],
    ["行(?=[走為事善惡義淫路動過在出完畢了])", "形", "common", 1, "xíng", "行 xíng（行走）／háng（銀行）。行走、行為、行事、行善、行惡、行義、行淫、行路、行動、行過、行在、行出、行完、行畢、行了——這些一定是 xíng。「行為」「行善」「行義」是新約書信的骨幹詞。為什麼不誤傷：háng 的搭配是銀行、行列、行業、排行，後面接的是名詞，這張清單接的全是動詞或補語", ["行業不同", "排行第三", "一行人上路", "各行各業", "內行人"]],
    ["行(?=神蹟|奇事|審判|公義|割禮|洗禮|善事|惡事)", "形", "common", 1, "xíng", "同上，只是這幾個要看兩個字才確定：行神蹟、行奇事、行審判、行公義、行割禮、行洗禮、行善事、行惡事。這一組在福音書與使徒行傳裡非常密", ["行業公會", "外行話"]],
    ["(遵|施|執|實|品|德|言|操|力|暴|罪|惡|善|修|流|舉|推|爬|步|通|逆|可|不|所|而|平|同|隨|遠|夜)行", "$1形", "common", 1, "xíng", "遵行、施行、執行、實行、品行、德行、言行、力行、暴行、罪行、惡行、善行、修行、流行、舉行、推行、爬行、步行、通行、逆行、可行、不行、所行、而行、同行、隨行、遠行、夜行——前面接這些字一定是 xíng。「遵行」與「施行」是舊約最密的兩個。為什麼不誤傷：銀行的「銀」、排行的「排」、行業——一個都沒收進來", ["排行榜", "各行各業", "一行字", "內行人", "行業"]],
    ["(本|名|福|情|安|身|恩|過|緣|部|充|養|成)分", "$1份", "common", 1, "fèn", "分 fēn（分開）／fèn（本分）。本分、名分、福分、情分、安分、身分、恩分、過分、緣分、部分、充分、養分、成分——這些是 fèn。「長子的名分」（創 25:31）整段都靠這兩個字。替代字用「份」，那本來就是這個意思的另一種寫法，不是硬湊的同音字", ["十分好", "分別為聖", "分開光暗", "分給眾人"]],
    ["(^|[^興豐茂旺昌強])盛(?=[滿著水油酒物在了])", "$1成", "common", 1, "chéng", "盛 shèng（興盛）／chéng（盛水）。「盛滿了」「盛在器皿裡」「盛油」「盛酒」——當動詞用的時候是 chéng。會幕與獻祭的段落很多。為什麼要看前面：「興盛了」「豐盛在於」的盛是 shèng，不排除掉就會中彈", ["興盛了起來", "豐盛在於恩典", "茂盛著", "旺盛在心"]],
    ["(相|獨|和睦共|設身)處", "$1杵", "common", 0, "chǔ", "處 chù（各處）／chǔ（相處）。「相處」「獨處」是 chǔ。但「杵」這個替代字很生僻，模型不一定唸得準，而且聖經裡「相處」不算多。先擱著，聽過再開", []],
  ];

  function mk(src) { return new RegExp(src, 'g'); }

  /* 這一條該不該用？預設看 on，但呼叫端可以逐條翻過來。 */
  function want(row, opt) {
    var key = row[0], i;
    if (opt.off) for (i = 0; i < opt.off.length; i++) if (opt.off[i] === key || opt.off[i] === row[2]) return false;
    if (opt.on) for (i = 0; i < opt.on.length; i++) if (opt.on[i] === key || opt.on[i] === row[2]) return true;
    return !!row[3];
  }

  /* 給 TTS321 用的那一份：[[RegExp, '替代字'], …] */
  function rules(opt) {
    opt = opt || {};
    var out = [], i;
    for (i = 0; i < T.length; i++) {
      if (want(T[i], opt)) out.push([mk(T[i][0]), T[i][1]]);
    }
    if (opt.extra) for (i = 0; i < opt.extra.length; i++) out.push(opt.extra[i]);
    return out;
  }

  /* 給設定頁與稽核工具用的那一份：帶著理由，人看得懂 */
  function all() {
    var out = [], i;
    for (i = 0; i < T.length; i++) {
      out.push({ p: T[i][0], r: T[i][1], group: T[i][2],
                 on: !!T[i][3], y: T[i][4], w: T[i][5], no: T[i][6] || [] });
    }
    return out;
  }

  /* 這一段文字裡，哪幾條規則真的派上用場？
     拿來稽核最有用——「我加了 51 條，實際上只有 9 條打到東西」
     這件事，不做這個查詢永遠不會知道。 */
  function hits(text, opt) {
    opt = opt || {};
    var out = [], i, m, n;
    text = String(text == null ? '' : text);
    for (i = 0; i < T.length; i++) {
      if (!want(T[i], opt)) continue;
      m = text.match(mk(T[i][0]));
      n = m ? m.length : 0;
      if (n) out.push({ p: T[i][0], r: T[i][1], group: T[i][2], y: T[i][4], w: T[i][5], n: n });
    }
    out.sort(function (a, b) { return b.n - a.n; });
    return out;
  }

  var GROUPS = {"kjv": "和合本古字與舊寫法", "poly": "破音字", "name": "聖經人名地名與和合本罕用字", "common": "最常讀錯的幾個多音字", "watch": "備而不用（要在真機聽過再開）"};

  return {
    rules: rules, all: all, hits: hits, groups: GROUPS,
    count: T.length,
    version: '1.0.0'
  };
})();

if (typeof module !== 'undefined' && module.exports) module.exports = SAY321;


/* ═══════════════════════════════════════════════════════════════════
   PRON321 · 真人朗讀發音修正（依技能 321-reading-pronunciation）
   只改「送去語音的文字」，畫面、分享、美圖的字一個都不動。
   · SHARED：兩版共用的指定讀音（繁、简兩種寫法都列）
   · TW：臺灣版（繁體介面）卻用了大陸口音語音（zh-CN）時才套
   · CN：大陸版（简体介面）卻用了臺灣口音語音（zh-TW）時才套
   規則一律帶上下文、長詞先；每條替代字只有一個讀音，套兩次也不會變（可重複套用）。
   ═══════════════════════════════════════════════════════════════════ */
var PRON321 = (function () {
  'use strict';
  var NUM = '[〇零一二三四五六七八九十百千萬万兩两幾几]+';
  var UNIT = '(?:肘|尺|丈|寸|虎口|竿|掌|里|步)';
  function R(s) { return new RegExp(s, 'g'); }
  /* [pattern, 替代] —— 繁、简各一條（同形的只寫一次） */
  var SHARED = [
    /* 重 chóng／zhòng */
    [R('重生'), '蟲生'], [R('重新'), '蟲新'], [R('重建'), '蟲建'],
    [R('重擔'), '眾擔'], [R('重担'), '众担'],
    /* 長 zhǎng：職稱、成長；長＋數字＋度量衡 cháng */
    [R('長(?=' + NUM + UNIT + ')'), '常'], [R('长(?=' + NUM + UNIT + ')'), '常'],
    [R('長(老|子|大|進|輩|執)'), '掌$1'],
    [R('长(老|子|大|进|辈|执)'), '掌$1'],
    [R('(成|生|年|家|族|官|兄|師|师|首|牧|夫|組|组|團|团|校|部|區|区|社)(長|长)(?![久遠远存期])'), '$1掌'],
    /* 差 chāi */
    [R('差(遣|派|役)'), '拆$1'],
    [R('([主神祂他我])差(?=[人你我他門门使])'), '$1拆'],
    /* 得著 dé zhuó */
    [R('得[著着](?![急涼凉迷火慌])'), '得酌'],
    /* 為 wèi：為主而活、為人禱告…（「成為」「以…為主」不在這些組合裡） */
    [R('(^|[^成作行認认稱称以視视])([為为])(?=(?:主|神|祂|基督|耶穌|耶稣)(?:而活|而死|作工|做工|擺上|摆上|受苦|犧牲|牺牲|捨命|舍命|捨己|舍己|發熱心|发热心))'), '$1衛'],
    [R('([為为])(?=(?:人|別人|别人|眾人|众人|你|你們|你们|我們|我们|他們|他们|弟兄姊妹)(?:禱告|祷告|代禱|代祷|代求|捨命|舍命))'), '衛'],
    /* 給 jǐ */
    [R('(供|補|补)[給给]'), '$1己'], [R('[給给]予'), '己予'],
    /* 應 yìng／yīng */
    [R('應許'), '映許'], [R('应许'), '映许'], [R('應驗'), '映驗'], [R('应验'), '映验'],
    [R('應當'), '英當'], [R('应当'), '英当'],
    /* 傳 chuán／zhuàn */
    [R('傳道'), '船道'], [R('传道'), '船道'],
    [R('(行|自)傳'), '$1賺'], [R('(行|自)传'), '$1赚'], [R('傳記'), '賺記'], [R('传记'), '赚记'],
    /* 專名與聖經特殊詞 */
    [R('沒藥'), '莫藥'], [R('没药'), '莫药'],
    [R('嗎哪'), '馬哪'], [R('吗哪'), '马哪'],
    [R('撒種'), '撒腫'], [R('撒种'), '撒肿'],
    [R('撒但'), '仨但'],
    [R('數一數'), '鼠一鼠'], [R('数一数'), '鼠一鼠'],
    [R('數(點|算)'), '鼠$1'], [R('数(点|算)'), '鼠$1'],
    [R('參孫'), '餐孫'], [R('参孙'), '餐孙'],
    [R('阿們'), '阿門'], [R('阿们'), '阿门'],
    [R('冠冕'), '官冕'],
    [R('朝(見|拜)'), '潮$1'], [R('朝(见|拜)'), '潮$1'],
    [R('背(起|負|负)'), '揹$1'],
    [R('看守'), '刊守'],
    [R('說客'), '稅客'], [R('说客'), '税客'],
    [R('年少'), '年紹'], [R('(^|[^多不減减缺很太至最])少年'), '$1紹年'],
    [R('盛(滿|满)'), '成$1'],
    [R('([一兩两三那這这])宿(?![舍])'), '$1朽'],
    [R('乾(?!坤)'), '甘'],
    [R('鴿'), '哥']
  ];
  /* 臺灣國語（繁體介面＋大陸口音語音） */
  var TW = [
    [R('[說说]服'), '稅服'], [R('[遊游][說说]'), '遊稅'],
    [R('期'), '奇'], [R('企'), '器'],
    [R('[危微]'), '圍'], [R('寂'), '疾'],
    [R('(^|[^人])[質质]'), '$1直'],
    [R('[暫暂]'), '站'], [R('[攜携]'), '西'], [R('曝'), '瀑'],
    [R('垃圾'), '樂色'], [R('[蝸蜗]'), '瓜'],
    [R('[結结]果子'), '節果子']
  ];
  /* 普通話（简体介面＋臺灣口音語音）——講義 App 在简体模式送出的可能仍是繁體原文，所以兩種字形都要認 */
  var CN = [
    [R('期'), '七'], [R('企'), '起'],
    [R('[危微]'), '威'], [R('寂'), '寄'],
    [R('(^|[^人])[质質]'), '$1至'],
    [R('[暂暫]'), '赞'], [R('[携攜]'), '鞋'], [R('曝光'), '爆光'],
    [R('垃圾'), '拉鸡'], [R('[蜗蝸]'), '窝']
  ];
  function run(list, s) {
    for (var i = 0; i < list.length; i++) s = s.replace(list[i][0], list[i][1]);
    return s;
  }
  /* std：'tw'（臺灣國語）或 'cn'（普通話）；voice：語音名稱（zh-TW-… / zh-CN-…）或語系 */
  /* 321-reading-pronunciation 2026-12-20：整詞同音字表（行 háng、撒、奧古斯督、楚女、長子→紫…），只改送去語音的字 */
  var PRE321 = [[/[種种]地/g,'眾第'],[/看中/g,'看眾'],[/[處处]女/g,'楚女']].concat([[/同行/g,"同形"],
 [/倒嚼/g,"倒叫"],
 [/切切/g,"怯怯"],
 [/(本|名|身|福|[緣缘])分/g,"$1份"],
 [/正月/g,"征月"],
 [/占卜/g,"沾卜"],
 [/(投|[歸归])降/g,"$1翔"],
 [/降服/g,"翔服"],
 [/星宿/g,"星秀"],
 [/(投|逃)奔/g,"$1笨"],
 [/勒索/g,"樂索"],
 [/羊圈/g,"羊眷"],
 [/一卷/g,"一眷"],
 [/推磨/g,"推默"],
 [/磨子/g,"默子"],
 [/石磨/g,"石默"],
 [/豁免/g,"獲免"],
 [/省察/g,"醒察"],
 [/省悟/g,"醒悟"],
 [/挑唆/g,"窕唆"],
 [/挑[撥拨]/g,"窕撥"],
 [/簸箕/g,"擘箕"],
 [/和泥/g,"活泥"],
 [/暖和/g,"暖活"],
 [/唱和/g,"唱賀"],
 [/劈柴/g,"匹柴"],
 [/迷糊/g,"迷乎"],
 [/喜好/g,"喜浩"],
 [/好色/g,"浩色"],
 [/埋怨/g,"瞞怨"],
 [/叱喝/g,"叱賀"],
 [/喝道/g,"賀道"],
 [/便宜/g,"駢宜"],
 [/脊背/g,"己背"],
 [/脊骨/g,"己骨"],
 [/肋骨/g,"淚骨"],
 [/瞭望/g,"料望"],
 [/薄荷/g,"擘荷"],
 [/倔[強强]/g,"倔匠"],
 [/便溺/g,"便尿"],
 [/停泊/g,"停博"],
 [/(著|着)(急|火|[涼凉]|迷)/g,"招$2"],
 [/[調调](和|[製制]|[養养])/g,"條$1"],
 [/[處处](死|治|[罰罚]|置|[決决]|在|[於于])/g,"楚$1"],
 [/相[處处]/g,"相楚"],
 [/(耕|栽)[種种]/g,"$1眾"],
 [/[種种](植|田|[樹树]|葡萄|[麥麦]|菜|[園园]|[莊庄]稼|了|下|在)/g,"眾$1"],
 [/所[種种]/g,"所眾"],
 [/中(箭|[傷伤]|[計计]|毒)/g,"眾$1"],
 [/(射|[擊击]|打|[選选]|命)中/g,"$1眾"],
 [/([厭厌]|憎)[惡恶]/g,"$1誤"],
 [/忖度/g,"忖奪"],
 [/[縫缝]隙/g,"鳳隙"],
 [/裂[縫缝]/g,"裂鳳"],
 [/耶路撒冷/g,"耶路仨冷"],
 [/撒母耳/g,"仨母耳"],
 [/撒迦利[亞亚]/g,"薩迦利亞"],[/得[進进]/g,"德進"],[/次行/g,"次形"],[/(已[經经]|病|孕)重(?=了|。|，|；)/g,"$1眾"],
 [/撒拉/g,"仨拉"],
 [/撒[瑪玛]利[亞亚]/g,"仨瑪利亞"],
 [/撒督/g,"仨督"],
 [/撒[該该]/g,"仨該"],
 [/撒都[該该]/g,"仨督該"],[/斯都/g,"斯督"],[/([京首故])都/g,"$1督"],[/[都]城/g,"督城"],[/勒(?!住|緊|马|馬)/g,"樂"],[/迦勒底/g,"迦樂底"],[/撒[馬瑪马玛]利[亞亚]/g,"仨馬利亞"],[/凱撒/g,"凱仨"],[/凯撒/g,"凯仨"],[/拿撒/g,"拿仨"],[/拉撒路/g,"拉仨路"],[/比撒列/g,"比仨列"],[/約撒拔/g,"約仨拔"],[/约撒拔/g,"約仨拔"],[/撒慕拿/g,"仨慕拿"],[/[參参]巴拉/g,"三巴拉"],[/行列/g,"航列"],[/行伍/g,"航伍"],[/[銀银]行/g,"銀航"],[/各行手[藝艺]/g,"各航手藝"],[/(第[一二三四五六七八九十]|[兩两二三四]|每)行(?![其強强走路事為为淫])/g,"$1航"],
 [/撒[羅罗][滿满]/g,"仨羅滿"],
 [/撒[萊莱]/g,"仨萊"],
 [/尼撒/g,"尼仨"],
 [/[亞亚]撒/g,"亞仨"],
 [/以撒/g,"以仨"],
 [/帖撒[羅罗]尼迦/g,"貼仨羅尼迦"],
 [/便雅[憫悯]/g,"駢雅憫"],
 [/撒[縵缦]/g,"仨縵"]]);
  function pre321(x){for(var i=0;i<PRE321.length;i++)x=x.replace(PRE321[i][0],PRE321[i][1]);return x}
  function fix(s, std, voice) {
    s = String(s == null ? '' : s);
    if (!/[㐀-鿿]/.test(s)) return s;            // 英文不動
    s = pre321(s);
    s = run(SHARED, s);
    s = s.replace(/[長长掌]子/g, '掌紫');
    var v = String(voice || '');
    var vTW = /zh[-_]TW|zh[-_]HK/i.test(v), vCN = /zh[-_]CN|cmn/i.test(v);
    if (std === 'tw' && vCN) s = run(TW, s);
    else if (std === 'cn' && vTW) s = run(CN, s);
    return s;
  }
  /* 裝置內建語音（speechSynthesis）也走同一套 */
  var stdNow = function () { return 'tw'; };
  function hookNative(getStd) {
    if (getStd) stdNow = getStd;
    try {
      var ss = window.speechSynthesis;
      if (!ss || ss.__pron) return;
      var sp = ss.speak.bind(ss);
      ss.speak = function (u) {
        try { if (u && u.text) u.text = fix(u.text, stdNow(), u.lang || ''); } catch (e) {}
        return sp(u);
      };
      ss.__pron = 1;
    } catch (e) {}
  }
  /* 只做兩岸差異那一段（給已經自己套過共用規則的引擎用，例如創世記的 TTS321） */
  function fixDiff(s, std, voice) {
    s = String(s == null ? '' : s);
    var v = String(voice || '');
    if (std === 'tw' && /zh[-_]CN|cmn/i.test(v)) return run(TW, s);
    if (std === 'cn' && /zh[-_]TW|zh[-_]HK/i.test(v)) return run(CN, s);
    return s;
  }
  return { fix: fix, fixDiff: fixDiff, hookNative: hookNative, SHARED: SHARED, TW: TW, CN: CN };
})();
