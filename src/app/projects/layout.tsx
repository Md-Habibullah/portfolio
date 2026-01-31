// app/projects/layout.tsx
export default function ProjectsLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-cosmic-dark">
            {children}
        </div>
    );
}