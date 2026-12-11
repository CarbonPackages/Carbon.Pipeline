export default function (ctx) {
    return {
        plugins: {
            "postcss-import": {
                resolve: ctx.resolve,
            },
            "postcss-sort-media-queries": true,
            autoprefixer: true,
            cssnano: ctx.minify
                ? {
                    disable: ["calc"],
                    options: {
                        discardComments: { removeAll: true },
                    },
                }
                : false,
            "postcss-reporter": {
                clearReportedMessages: true,
            },
        },
    };
}
