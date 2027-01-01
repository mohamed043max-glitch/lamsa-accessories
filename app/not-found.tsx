import Link from "next/link";

export default function NotFound(): React.ReactNode {
  return (
    <div className="shell not-found">
      <h1>الصفحة مش موجودة</h1>
      <p>يمكن الرابط قديم أو القطعة اتشالت من المتجر.</p>
      <Link href="/" className="button primary">
        رجوع للمتجر
      </Link>
    </div>
  );
}
