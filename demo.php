<?php

declare(strict_types=1);

use Showcase\Catalog\{Catalog, Company, Product};

require __DIR__ . '/Catalog.php';

$catalog = new Catalog();
$catalog->register(new Company(10, 'Example Co.', 'Group A', 'Fars'));
$catalog->save(new Product(401, 'Coating', 10, 'Chemicals'));
$catalog->save(new Product(404, 'Resin', 10, 'Chemicals'));
$catalog->register(new Company(10, 'Renamed Co.', 'Group A', 'Fars'));

$cards = $catalog->cards(province: 'Fars', group: 'Chemicals');
echo json_encode(iterator_to_array($cards), JSON_PRETTY_PRINT | JSON_THROW_ON_ERROR), PHP_EOL;
