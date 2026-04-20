export default function PackageDetails({ data }) {
  if (!data) return null;

  return (
    <div>
      <h2>Package Details</h2>
      <pre>{data}</pre>
    </div>
  );
}