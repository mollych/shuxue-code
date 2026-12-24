module.exports = {
    defaultTheme: "production",
    gameThemes: {},
    themes: {
        production: {
            portrait: {
                w: 852,
                h: 1846,
                title: [ .28, .087, .43, .047 ],
                prompt: [ .2, .17, .6, .025 ],
                board: [ .09, .26, .82, .475 ]
            },
            landscape: {
                w: 1448,
                h: 1086,
                title: [ .33, .105, .34, .061 ],
                prompt: [ .255, .218, .48, .046 ],
                board: [ .175, .35, .73, .49 ]
            },
            "pad-portrait": {
                w: 1086,
                h: 1448,
                title: [ .325, .072, .35, .046 ],
                prompt: [ .24, .157, .52, .031 ],
                board: [ .12, .25, .76, .505 ]
            }
        }
    }
};