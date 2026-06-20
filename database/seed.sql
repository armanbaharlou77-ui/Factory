insert into categories (name, description)
values
  ('کفش', 'نمونه دسته محصول برای کارخانه کفش'),
  ('پیرهن', 'نمونه دسته محصول پوشاک'),
  ('موتور', 'نمونه دسته محصول صنعتی')
on conflict (name) do nothing;

insert into attribute_definitions (category_id, name, data_type, is_required, sort_order)
select c.id, x.name, x.data_type, x.is_required, x.sort_order
from categories c
join (
  values
    ('کفش', 'سایز', 'number', true, 1),
    ('کفش', 'رنگ', 'text', true, 2),
    ('کفش', 'جنس رویه', 'text', false, 3),
    ('پیرهن', 'سایز', 'text', true, 1),
    ('پیرهن', 'جنس پارچه', 'text', false, 2),
    ('پیرهن', 'نوع یقه', 'text', false, 3),
    ('موتور', 'حجم موتور', 'number', true, 1),
    ('موتور', 'مدل', 'text', true, 2),
    ('موتور', 'سال ساخت', 'number', false, 3)
) as x(category_name, name, data_type, is_required, sort_order)
on c.name = x.category_name
on conflict (category_id, name) do nothing;
