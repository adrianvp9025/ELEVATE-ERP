import { DocumentList } from "@/components/dashboard/documents/document-list";

export default function DocumentsPage() {
  return (
    <div className="flex-1 space-y-4">
       <div className="space-y-1 mb-6">
            <h1 className="text-3xl font-bold tracking-tight">Gestión Documental</h1>
            <p className="text-muted-foreground">
                Administra, firma y comparte los documentos importantes de tu empresa.
            </p>
        </div>
      <DocumentList />
    </div>
  );
}
