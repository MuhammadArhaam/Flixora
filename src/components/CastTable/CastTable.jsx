import styles from './CastTable.module.css';
export default function CastTable({ cast = [] }) {
  return (
    <div className="table-responsive">
      <table className={`table table-striped table-hover ${styles.table}`}>
        <thead><tr><th>Cast member</th><th>Character</th></tr></thead>
        <tbody>
          {cast.slice(0, 12).map((person) => (
            <tr key={person.cast_id || person.credit_id}>
              <td>{person.name}</td>
              <td>{person.character}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
