const { src, dest, task, series, parallel, watch } = require("gulp");
const sass = require("gulp-sass")(require("sass"));
const cssnano = require("gulp-cssnano");
const rename = require("gulp-rename");
const concat = require("gulp-concat");
const uglify = require("gulp-uglify");
const imagemin = require("gulp-imagemin");
const browserSync = require("browser-sync").create();

// Hello World
task("hello", (done) => {
    console.log("Hello World");
    done();
});

// SCSS
task("scss", () => {
    return src("app/scss/*.scss")
        .pipe(sass())
        .pipe(cssnano())
        .pipe(rename({suffix: ".min"}))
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

// Images
task("images", () => {
    return src("app/img/*")
        .pipe(imagemin())
        .pipe(dest("dist/imgs"))
        .pipe(browserSync.stream());
});

// HTML
task("html", () => {
    return src("app/*.html")
        .pipe(dest("dist"))
        .pipe(browserSync.stream());
});

// BrowserSync
task("serve", () => {
    browserSync.init({ server: { baseDir: "dist" } });
    watch("app/scss/*.scss", series("scss"));
    watch("app/js/*.js", series("js"));
    watch("app/img/*", series("images"));
    watch("app/*.html", series("html"));
});

// Default
task("default", series("hello", parallel("scss", "js", "images", "html"), "serve"));
