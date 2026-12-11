export default function (ctx) {
    return {
        plugins: {
            "postcss-import": {
                resolve: ctx.resolve,
            },
            "tailwindcss/nesting": true,
            tailwindcss: ctx.tailwindcss,
            autoprefixer: true,
            cssnano: ctx.minify
                ? {
                    disable: ["calc"],
                    options: {
                        discardComments: { removeAll: true },
                    },
                }
                : false,
        },
    };
}
