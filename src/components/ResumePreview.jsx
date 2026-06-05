import ModernTemplate from './templates/ModernTemplate';
import ClassicTemplate from './templates/ClassicTemplate';
import MinimalistTemplate from './templates/MinimalistTemplate';
import ExecutiveTemplate from './templates/ExecutiveTemplate';

export default function ResumePreview({ data, template }) {
  switch (template) {
    case 'classic':
      return <ClassicTemplate data={data} />;
    case 'minimalist':
      return <MinimalistTemplate data={data} />;
    case 'executive':
      return <ExecutiveTemplate data={data} />;
    case 'modern':
    default:
      return <ModernTemplate data={data} />;
  }
}
