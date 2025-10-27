import { ProcessBuilder } from "@/components/dashboard/process-builder/ProcessBuilder";
import { getCompanyData } from "@/lib/auth";

export default function ProcessBuilderPage({ params }: { params: { templateId: string } }) {
  const { PLANTILLAS_PROCESOS } = getCompanyData("empresa-1");
  const template = PLANTILLAS_PROCESOS[params.templateId];

  if (!template) {
    return <div>Plantilla no encontrada.</div>;
  }
  
  // For simplicity, we'll pass the latest version to the builder.
  // A real implementation might let the user choose a version to edit.
  const latestVersionKey = Object.keys(template.versiones).sort().pop() || 'v1';
  const latestVersion = template.versiones[latestVersionKey];

  return (
    <div className="h-[calc(100vh-60px)] w-full">
      <ProcessBuilder 
        initialTemplate={{...template, id: params.templateId}}
        initialVersion={latestVersion} 
        initialVersionKey={latestVersionKey}
      />
    </div>
  );
}
