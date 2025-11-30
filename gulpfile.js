const { src, dest, task, series, parallel, watch } = require("gulp");
const sass = require("gulp-sass")(require("sass"));
const cssnano = require("gulp-cssnano");
const rename = require("gulp-rename");
const concat = require("gulp-concat");
const uglify = require("gulp-uglify");
const browserSync = require("browser-sync").create();
const fileInclude = require("gulp-file-include");

// Копіювання Bootstrap CSS
task("bootstrap-css", () => {
    return src("node_modules/bootstrap/dist/css/bootstrap.min.css")
        .pipe(dest("dist/css"));
});

// Копіювання Bootstrap JS
task("bootstrap-js", () => {
    return src("node_modules/bootstrap/dist/js/bootstrap.bundle.min.js")
        .pipe(dest("dist/js"));
});

// SCSS -> CSS
task("scss", () => {
    return src("app/scss/main.scss")
        .pipe(sass().on('error', sass.logError))
        .pipe(cssnano())
        .pipe(rename("index.min.css"))
        .pipe(dest("dist/css"))
        .pipe(browserSync.stream());
});

// JS
task("js", () => {
    return src("app/js/*.js")
        .pipe(concat("main.min.js"))
        .pipe(uglify())
        .pipe(dest("dist/js"))
        .pipe(browserSync.stream());
});

// HTML збірка з partials
task("html", () => {
    return src("app/*.html")
        .pipe(fileInclude({
            prefix: '@@',
            basepath: '@file'
        }))
        .pipe(dest("dist"))
        .pipe(browserSync.stream());
});

// --- НОВА ЗАДАЧА: Копіювання JSON ---
task("json", () => {
    return src("app/data.json") // Беремо файл з app/
        .pipe(dest("dist"))     // Кладемо в корінь dist/
        .pipe(browserSync.stream());
});

// Таск для копіювання зображень
task("images", () => {
    return src("app/img/**/*.*", {encoding: false})
        .pipe(dest("dist/img"))
        .pipe(browserSync.stream());
});

// BrowserSync
task("serve", () => {
    browserSync.init({ server: { baseDir: "dist" } });

    watch("app/scss/**/*.scss", series("scss"));
    watch("app/js/*.js", series("js"));
    watch("app/**/*.html", series("html"));
    watch("app/img/**/*.*", series("images"));

    // Слідкуємо за змінами в JSON
    watch("app/data.json", series("json"));
});

// Default task (додали "json" у список parallel)
task("default", series(
    parallel("html", "scss", "js", "json", "bootstrap-css", "bootstrap-js", "images"),
    "serve"
));