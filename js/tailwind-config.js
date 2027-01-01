tailwind.config = {
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['"Inter"', 'sans-serif'],
                        mono: ['"JetBrains Mono"', 'monospace'],
                        serif: ['"Newsreader"', 'serif'],
                    },
                    colors: {
                        void: '#FFFFFF',
                        surface: '#FAFAFA',
                        panel: '#F4F4F5',
                        border: '#E4E4E7',
                        maroon: {
                            50: '#fdf2f8',
                            100: '#fce7f3',
                            200: '#fbcfe8',
                            400: '#e1708f',
                            500: '#C74B6D',
                            600: '#9f2a4f',
                            800: '#6b1834',
                            900: '#4a1024',
                        },
                        sand: '#18181B',
                        muted: '#71717A',
                    },
                    backgroundImage: {
                        'grid-fine': "url(\"data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h40v40H0V0zm1 1h38v38H1V1z' fill='%23000000' fill-opacity='0.03' fill-rule='evenodd'/%3E%3C/svg%3E\")",
                    }
                }
            }
        }