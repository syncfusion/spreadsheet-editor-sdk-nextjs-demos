'use strict';

var gulp = require('gulp');
var spawn = require('child_process').spawn;

gulp.task('styles', function () {
    return gulp.src([
        './node_modules/@syncfusion/ej2/material3.css',
        './node_modules/@syncfusion/ej2/material3-dark.css',
        './node_modules/@syncfusion/ej2/bootstrap5.3.css',
        './node_modules/@syncfusion/ej2/bootstrap5.3-dark.css',
        './node_modules/@syncfusion/ej2/fluent2.css',
        './node_modules/@syncfusion/ej2/fluent2-dark.css',
        './node_modules/@syncfusion/ej2/fluent2-highcontrast.css',
        './node_modules/@syncfusion/ej2/tailwind3.css',
        './node_modules/@syncfusion/ej2/tailwind3-dark.css',
        './node_modules/@syncfusion/ej2/highcontrast.css',
        './node_modules/@syncfusion/ej2/fluent.css',
        './node_modules/@syncfusion/ej2/fluent-dark.css',
        './node_modules/@syncfusion/ej2/tailwind.css',
        './node_modules/@syncfusion/ej2/tailwind-dark.css'
    ]).pipe(gulp.dest('./public/styles/ej2/'));
});

gulp.task('src-ship', function () {
    return gulp.src('./src/app/[[]theme[]]/**/*', {
        base: './src/app/[theme]'
    }).pipe(gulp.dest('./public/src/'));
});

gulp.task('prepare-assets', gulp.parallel('styles', 'src-ship'));

gulp.task('serve', gulp.series('prepare-assets', function (done) {
    var nextCli = require.resolve('next/dist/bin/next');
    var port = process.env.PORT || 3000;
    console.log('Spreadsheet sample: http://localhost:' + port + '/nextjs/tailwind3/spreadsheet/default');
    var server = spawn(process.execPath, [nextCli, 'dev'], {
        stdio: 'inherit',
        env: process.env
    });

    server.on('error', done);
    server.on('exit', function (code, signal) {
        if (signal) {
            done(new Error('Next.js dev server stopped after receiving ' + signal + '.'));
        } else if (code !== 0) {
            done(new Error('Next.js dev server exited with code ' + code + '.'));
        } else {
            done();
        }
    });
}));
