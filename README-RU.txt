Публикация через Firebase Hosting на Mac

Сайт рассчитан на https://peptides-for-weight-loss.web.app/
Нужен доступ к существующему сайту Firebase Hosting с ID peptides-for-weight-loss.
По умолчанию проект и сайт имеют одинаковый ID. Если это дополнительный сайт другого проекта, исправьте только ID проекта в .firebaserc и в параметре --project. Значение hosting.site в firebase.json оставьте прежним.

Распакуйте архив. Откройте Terminal в папке firebase, где лежат firebase.json и public.
Понадобятся Node.js LTS и npm. Команда npx при первом запуске предложит установить Firebase CLI.

1. Войдите в аккаунт

npx --yes firebase-tools login

2. Проверьте проект и наличие сайта

npx --yes firebase-tools hosting:sites:list --project peptides-for-weight-loss

3. Для локального просмотра без публикации

npx --yes firebase-tools emulators:start --only hosting --project peptides-for-weight-loss

Откройте адрес из Terminal. Для остановки нажмите Control + C.
Не открывайте отдельные HTML-файлы двойным кликом. Путь к ресурсам идёт от корня сайта.

4. Публикация заменит текущую версию этого сайта Firebase Hosting. Для публикации выполните

npx --yes firebase-tools deploy --only hosting --project peptides-for-weight-loss

Повторная инициализация firebase init не нужна. Загрузке подлежит только содержимое public, а firebase.json задаёт серверные правила.

5. Проверьте после публикации

https://peptides-for-weight-loss.web.app/
https://peptides-for-weight-loss.web.app/faq/
https://peptides-for-weight-loss.web.app/sitemap.xml

В Terminal можно проверить заголовок Location без перехода на сайт магазина.

curl -sSI 'https://peptides-for-weight-loss.web.app/order/?utm_source=alexseo&utm_medium=reels'
curl -sSI 'https://peptides-for-weight-loss.web.app/order-product/?utm_source=alexseo&utm_medium=reels'

Ожидаемый адрес назначения для обоих переходов
https://almapeptides.com/shop/?utm_source=alexseo&utm_medium=reels

Если сайт не принадлежит вашему проекту, не публикуйте под другим именем без замены домена в canonical, JSON-LD, Open Graph, robots.txt и sitemap.xml.
