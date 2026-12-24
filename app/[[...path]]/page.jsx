import Market from "../market";
export default async function Page({ params }) {
  return <Market path={(await params).path || []} />;
}
