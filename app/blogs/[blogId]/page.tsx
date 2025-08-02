export default async function blogs({ params }: any) {
  const data = await params;
  return (
    <div>
      hi there blog 1
      <br />
      {JSON.stringify(data)}
    </div>
  );
}
