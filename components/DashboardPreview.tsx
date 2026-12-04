import Image from "next/image";

export default function DashboardPreview() {
  return (
    <figure className="dashboard-shell">
      <Image
        src="/clients/happy-morning-dashboard.webp"
        alt="Happy Morning Clinic management dashboard showing its overview, appointments, patient directory, billing, doctor availability and medicine sections"
        width={1368}
        height={690}
        sizes="(min-width: 1220px) 580px, (min-width: 980px) 48vw, 100vw"
        priority
      />
      <figcaption className="dashboard-caption">A real clinic admin dashboard</figcaption>
    </figure>
  );
}
