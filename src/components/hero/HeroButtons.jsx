import Button from "../ui/Button";

export default function HeroButtons() {
  return (
    <div className="flex flex-wrap gap-5 pt-3">

      <Button href="http://162.35.172.155/">
        🚀 Live Demo
      </Button>

      <Button
        variant="secondary"
        href="https://github.com/MOhammed-ELgabry/Book-Shop"
      >
        💻 GitHub
      </Button>

    </div>
  );
}