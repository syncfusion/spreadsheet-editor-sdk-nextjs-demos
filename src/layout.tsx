export function generateStaticParams() {
    const themes = ['material3', 'material3-dark', 'bootstrap5', 'bootstrap5-dark', 'fluent2', 'fluent2-dark', 'tailwind3', 'tailwind3-dark', 'fluent2-highcontrast'];
    return themes.map((theme) => ({
        theme: theme
    }));
}

export default function ThemeLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return children;
}
