// A fixed time zone, because the server runs in UTC and the author does not.
const format = new Intl.DateTimeFormat('en-GB', {
  dateStyle: 'long',
  timeZone: 'Europe/Sofia',
});

export default function PostDate({ iso }: { iso: string }) {
  return (
    <time dateTime={iso} className="block text-sm text-fg-subtle">
      {format.format(new Date(iso))}
    </time>
  );
}
