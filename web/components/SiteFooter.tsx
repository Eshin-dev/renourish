import { Container } from "./Container";

export function SiteFooter() {
    return (
        <footer className="border-t border-sand/70 bg-cream py-8 text-sm text-bark/70">
            <Container className="flex flex-wrap items-center justify-between gap-4">
                <p>© {new Date().getFullYear()} Renourish. All rights reserved.</p>
                <p>Holistic naturopathic nutrition in service of steady vitality.</p>
            </Container>
        </footer>
    );
}
