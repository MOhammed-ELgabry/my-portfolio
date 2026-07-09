import Button from "../ui/Button";

export default function HeroButtons() {
  return (
    <div className="flex flex-wrap gap-4 pt-3">

      <Button href="http://162.35.172.155/">
        🌐 Explore Book Store
      </Button>

      <Button
        variant="secondary"
        href="https://github.com/MOhammed-ELgabry/Book-Shop"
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