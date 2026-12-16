<?php

declare(strict_types=1);

namespace Showcase\Catalog;

use DomainException;
use InvalidArgumentException;

final readonly class Company
{
    public function __construct(
        public int $id,
        public string $name,
        public string $holding,
        public string $province,
    ) {
        if ($id < 1 || in_array('', array_map('trim', [$name, $holding, $province]), true)) {
            throw new InvalidArgumentException('Incomplete company');
        }
    }
}

final readonly class Product
{
    public function __construct(
        public int $sku,
        public string $name,
        public int $companyId,
        public string $group,
    ) {
        if ($sku < 1 || $companyId < 1 || trim($name) === '' || trim($group) === '') {
            throw new InvalidArgumentException('Incomplete product');
        }
    }
}

final class Catalog
{
    private array $companies = [];
    private array $products = [];

    public function register(Company $company): void
    {
        $this->companies[$company->id] = $company;
    }

    public function save(Product $product): void
    {
        if (!isset($this->companies[$product->companyId])) {
            throw new DomainException("Unknown company for SKU {$product->sku}");
        }
        $this->products[$product->sku] = $product;
    }

    public function cards(?string $province = null, ?string $group = null): iterable
    {
        foreach ($this->products as $product) {
            $company = $this->companies[$product->companyId];
            if (($province !== null && $company->province !== $province)
                || ($group !== null && $product->group !== $group)) {
                continue;
            }
            yield $product->sku => [
                'title' => $product->name,
                'company' => $company->name,
                'holding' => $company->holding,
                'province' => $company->province,
                'group' => $product->group,
            ];
        }
    }
}
