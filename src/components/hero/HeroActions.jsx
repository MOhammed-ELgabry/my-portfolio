import Button from "../ui/Button";

export default function HeroButtons() {
  return (
    <div className="flex flex-wrap gap-4 pt-3">

      <Button href="https://orbit-crm-eg.duckdns.org">
        🚀 View Orbit CRM
      </Button>

      <Button
        variant="secondary"
        href="https://github.com/MOhammed-ELgabry/orbit-crm"
      >
        💻 GitHub
      </Button>

      <Button
        variant="secondary"
        href="/cv/Mohammed_Elgabry_CV.pdf"
      >
        📄 Download CV
      </Button>

    </div>
  );
}