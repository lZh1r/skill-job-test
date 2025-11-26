import { TableCell, TableRow } from "../ui/table";

export default function SkillsFallback() {
    return (
        <>
            {
                Array.from({length: 10}, (_, i) => (
                    <TableRow key={i} className="">
                        <TableCell>
                            <div className="bg-neutral-600 animate-pulse py-2 w-40 rounded-2xl"/>
                        </TableCell>
                        <TableCell>
                            <div className="bg-neutral-600 animate-pulse py-2 w-8 rounded-2xl place-self-center"/>
                        </TableCell>
                        <TableCell>
                            <div className="bg-neutral-600 animate-pulse py-2 w-8 rounded-2xl place-self-center"/>
                        </TableCell>
                        <TableCell>
                            <div className="bg-neutral-600 animate-pulse py-2 w-8 rounded-2xl place-self-center"/>
                        </TableCell>
                    </TableRow>
                ))
            }
        </>
    );
}