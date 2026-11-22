<?php

class Enumerati
{
    private array $records = [];

    public function __construct()
    {
        $file = __DIR__ . '/enumerati.json';

        $json = file_get_contents($file);

        if ($json === false) {
            throw new RuntimeException(
                'Impossibile leggere enumerati.json'
            );
        }

        $data = json_decode(
            $json,
            true,
            512,
            JSON_THROW_ON_ERROR
        );

        $this->records = $data['records'] ?? [];
    }

    // Verifica se il record è valido
    private function valido(array $record): bool
    {
        return trim((string)($record['xstat'] ?? '')) === '';
    }

    // Elenco dei record validi di un settore
    public function elenco(string $tipo): array
    {
        $result = array_filter(
            $this->records,
            fn($r) =>
                $r['xtipo'] === $tipo &&
                $this->valido($r)
        );

        usort(
            $result,
            fn($a, $b) =>
                $a['xprog'] <=> $b['xprog']
        );

        return $result;
    }

    // Decodifica di un codice valido
    public function descrizione(
        string $tipo,
        string $codice
    ): string {
        foreach ($this->records as $record) {
            if (
                $record['xtipo'] === $tipo &&
                $record['xcod'] === $codice &&
                $this->valido($record)
            ) {
                return $record['xdes'];
            }
        }

        return '';
    }

    // Ricerca tramite ID univoco
    // Comprende anche sospesi e annullati
    public function elemento(int $id): ?array
    {
        foreach ($this->records as $record) {
            if ((int)$record['xid'] === $id) {
                return $record;
            }
        }

        return null;
    }
public function elencoAdmin(string $tipo, string $stato = ''): array
{
    $result = array_filter(
        $this->records,
        function ($record) use ($tipo, $stato) {

            if ($record['xtipo'] !== $tipo) {
                return false;
            }

            $statoRecord = trim((string)($record['xstat'] ?? ''));

            if ($stato === 'T') {
                return true;
            }

            return $statoRecord === $stato;
        }
    );

    usort(
        $result,
        fn($a, $b) => $a['xprog'] <=> $b['xprog']
    );

    return array_values($result);
}


public function settori(): array
{
    $settori = [];

    foreach ($this->records as $record) {

        if (($record['xcod'] ?? '') !== '*') {
            continue;
        }

        $codice = trim((string)($record['xtipo'] ?? ''));
        $descrizione = trim((string)($record['xdes'] ?? ''));

        if ($codice === '') {
            continue;
        }

        $settori[$codice] = [
            'codice' => $codice,
            'descrizione' => $descrizione
        ];
    }

    ksort($settori, SORT_STRING);

    return array_values($settori);
}


}
