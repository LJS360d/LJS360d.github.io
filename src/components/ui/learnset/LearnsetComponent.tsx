import { getMoveName } from '../../../data/lookups';
import type { Species } from '../../../data';

interface LearnsetInfoProps {
  learnset: Species['levelUpLearnset'];
}

export default function LearnsetComponent(props: LearnsetInfoProps) {
  if (!props.learnset.length) return null;
  return (
    <div class='overflow-auto max-h-44 sb-base'>
      <table class='table-zebra table-xs'>
        <thead>
          <tr>
            <th>Lvl</th>
            <th>Move</th>
          </tr>
        </thead>
        <tbody>
          {props.learnset.map((move) => (
            <tr>
              <td>{move.level}</td>
              <td>{getMoveName(move.move)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
