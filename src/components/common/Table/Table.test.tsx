import { render, screen } from '@testing-library/react';
import { Table } from './Table';

describe('Table', () => {
  it('provides caption context', () => {
    render(
      <Table caption="Student marks" id="marks-table">
        <tbody>
          <tr>
            <td>CS101</td>
          </tr>
        </tbody>
      </Table>
    );
    expect(screen.getByRole('table')).toHaveAccessibleName('Student marks');
  });
});

