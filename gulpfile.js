const gulp = require("gulp");
const sass = require("gulp-sass")(require("sass"));
const browserSync = require("browser-sync").create();

function styles() {
  return gulp.src("./src/styles/main.scss")
    .pipe(sass({ outputStyle: "compressed" }))
    .pipe(gulp.dest("./dist/css"))
    .pipe(browserSync.stream());
}

function serve() {

  browserSync.init({
    server: {
      baseDir: "./"
    }
  });

  gulp.watch("./src/styles/**/*.scss", styles);
  gulp.watch("./*.html").on("change", browserSync.reload);
}

exports.default = styles;
exports.watch = gulp.series(
  styles,
  serve
);