const fs = require('fs');
const path = require('path');
const root = 'C:/Users/ohayo/workspace/yk-web';
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const write = (name, text) => fs.writeFileSync(path.join(root, name), text);
const file = 'guide-company-domain.html';
if (fs.existsSync(path.join(root, file))) throw new Error('Article already exists');
const title = '企業のドメインの選び方｜co.jp・jp・comの違いと失敗しない決め方';
const description = '企業のドメインはco.jp・jp・comのどれがよい？登録条件や用途の違い、会社名を使った決め方、取得サービスの比較ポイント、更新・管理の注意点を解説します。';
const sections = [
['choose', '企業のドメインはco.jp・jp・comのどれがよい？', `
<p>日本国内で登記している会社の公式サイトなら、まず<strong>co.jp</strong>を候補にするとよいでしょう。ブランドごとのサイトや個人事業には<strong>jp</strong>、海外向けの事業も想定するなら<strong>com</strong>も選択肢です。</p>
<div class="table-scroll"><table><caption>企業が検討したい代表的なドメイン</caption><thead><tr><th scope="col">種類</th><th scope="col">登録条件の概要</th><th scope="col">用途の目安</th></tr></thead><tbody><tr><th scope="row">co.jp</th><td>日本国内で登記している会社など。原則1組織につき1つ</td><td>企業全体の公式サイト</td></tr><tr><th scope="row">jp</th><td>日本国内に住所を持つ個人・団体・組織。複数登録可能</td><td>国内向けサイト、ブランドサイト、個人事業</td></tr><tr><th scope="row">com</th><td>一般に個人・法人を問わず登録可能</td><td>海外向け事業、国を限定しないブランドサイト</td></tr></tbody></table></div>
<p>co.jpとjpの登録対象はJPRSが定めています。co.jpには、組織名変更や合併などに伴う「1組織1ドメイン名」の例外制度もあります（<a class="link" href="https://jprs.jp/about/jp-dom/spec/">JPRS：種類と対象</a>）。</p>
<h3>co.jp：会社の公式サイトの第一候補</h3><p>登録対象が日本国内で登記している会社などに限られるため、日本の会社であることを伝えたい場合に適しています。会社概要、事業紹介、採用情報をまとめた企業サイトで検討しやすい種類です。</p><p>ただし、登録条件があることと、取引の安全性が保証されることは別です。会社情報や連絡先を明示し、サイトの内容も継続して更新しましょう。</p>
<h3>jp：国内向けの事業やブランドに</h3><p>国内向けのサービスや店舗、ブランドサイトの候補です。国内住所の条件を満たせば個人事業主も登録できます。会社全体にはco.jp、別ブランドにはjpという使い分けも考えられます。</p>
<h3>com：海外向けや国を限定しない事業に</h3><p>海外の顧客にも案内するサイトや、国を限定せず展開するブランドの候補になります。海外展開をする企業が必ずcomを選ぶ必要はありません。企業情報を伝えるサイトか、サービスのブランドを広めるサイトかで判断しましょう。</p>`],
['seo', 'co.jpを選ぶとSEOで有利になる？', `
<p><strong>co.jpを選ぶだけで検索順位が上がるとはいえません。</strong>Googleは、ドメイン名に含まれるキーワードだけによる順位への影響は小さく、末尾の種類も特定の国を対象とする場合などを除いて重視しないと説明しています（<a class="link" href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide?hl=ja">Google：SEOスターターガイド</a>）。</p><p>「SEOに強そう」という理由だけで選ぶより、会社名とのつながり、覚えやすさ、入力のしやすさを優先しましょう。検索キーワードを無理に詰め込む必要はありません。</p><p>取得後は、顧客の疑問に答える内容を整え、事業やサービスの情報を分かりやすく届けていきましょう。取り組み方は<a class="link" href="seo.html">SEOガイド</a>で紹介しています。</p>`],
['naming', '企業のドメイン名を決める5つのポイント', `
<h3>1. 会社名やブランド名を基本にする</h3><p>企業全体のサイトなら会社名、サービス専用サイトならブランド名を基本に考えます。英語表記やローマ字表記が複数ある場合は、社内で表記を統一しておくと名刺やメールにも展開しやすくなります。</p>
<h3>2. 短さと伝わりやすさを両立する</h3><p>短くても、意味の分からない略語では覚えにくくなります。電話で伝えて入力できるか、数字やハイフンを何度も説明しなくてよいかを確認しましょう。<code>info@example.co.jp</code>のように、メールアドレスにした状態でも確認すると判断しやすくなります。</p>
<h3>3. 将来の事業にも合う名前にする</h3><p>会社全体のドメインに限定的な商品名や地域名を入れると、新規事業や出店時に実態と合わなくなる場合があります。企業全体には会社名、個別事業にはサービス名というように、サイトの役割を整理しましょう。</p>
<h3>4. 他社との混同がないか確認する</h3><p>空いている名前でも、他社名や商品名に似ていないか確認します。JPRSも、ドメイン登録・使用時に他者の権利を侵害しないよう注意を促しています（<a class="link" href="https://jprs.jp/registration/index.html">JPRS：JPドメイン名の登録</a>）。類似名称がある場合は末尾を変えるだけで判断せず、文字列自体を見直しましょう。</p>
<h3>5. 会社名が取れないときは自然な補足を加える</h3><p>まずは正式な英語表記や認知されている略称を確認し、次に事業に関係する短い単語を加える方法、別の種類で取得する方法を検討します。意味のない数字やハイフンを重ねるより、会社との関係を説明できる名前がおすすめです。</p>`],
['registrar', '取得サービスは初年度料金だけで選ばない', `
<p>ドメインの種類が決まったら、取得・管理するサービスを選びます。<strong>「どのドメインにするか」と「どこで取得するか」は分けて考える</strong>と整理しやすくなります。</p><ul><li><strong>更新料金：</strong>2年目以降の費用と追加料金</li><li><strong>対応する種類：</strong>希望するco.jp・jp・comなどを扱っているか</li><li><strong>法人での利用：</strong>法人名義、請求書、支払い方法への対応</li><li><strong>管理機能：</strong>多要素認証、権限管理、必要なDNS設定</li><li><strong>移管とサポート：</strong>他社へ移す場合の条件、問い合わせ方法</li></ul><p>サーバー契約とのセット特典を使う場合は、無料になる条件やサーバー解約後の扱いも確認しましょう。</p><div class="note tip"><b>取得先を比較するなら</b><a class="link" href="guide-domain-registrar.html">ドメイン取得サービス5社の比較とよくある失敗</a>で、更新料金を含めた比較ポイントを紹介しています。希望する種類の取り扱いと最新料金は、各社の公式情報で確認してください。</div>`],
['management', '取得後は会社で管理できる体制を整える', `
<h3>登録者と管理権限を確認する</h3><p>企業用ドメインは自社を登録者として適切に登録し、契約情報を会社で把握します。制作会社に取得を依頼する場合も、登録名義、更新と支払いの担当、契約終了時の引き継ぎ方法を確認しましょう。</p><p>担当者の退職や制作会社の変更があっても管理を続けられるように、管理者の権限と復旧手段を整理します。管理サービスが提供する多要素認証も設定しましょう。</p>
<h3>自動更新だけでなく決済と通知先も確認する</h3><p>自動更新が有効でも、カードの期限切れや決済失敗で更新できないことがあります。支払い方法と通知先を定期的に確認し、担当者個人だけに連絡が届く状態を避けましょう。対象ドメインの障害時にも連絡できる予備の連絡先や復旧手段も、サービスの対応範囲で確保しておくと安心です。</p>
<h3>使わなくなっても、すぐに手放さない</h3><p>廃止したドメインが第三者に再登録されると、過去のリンクなどを悪用されるおそれがあります。廃止前に、利用していたメール、外部サービスのアカウント、掲載先を確認してください（<a class="link" href="https://jprs.jp/registration/suspended/">JPRS：ドメイン名の廃止に関する注意</a>）。</p>`],
['change', 'すでにjpやcomを使っている会社は変更すべき？', `
<p>現在のドメインで問題なく運営できているなら、co.jpにすることだけを目的とした変更は慎重に検討しましょう。URLの転送、メール、名刺、広告など影響する範囲が広いためです。</p><p>Googleも、URL変更を伴う移転では検索順位が一時的に変動する可能性を説明しています。社名変更などで移転が必要な場合は、新旧ページの対応を整理し、適切な恒久的リダイレクトなどを準備します（<a class="link" href="https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes?hl=ja">Google：URL変更を伴うサイト移転</a>）。</p>`],
['faq', '企業のドメイン選びでよくある質問', `
<h3>合同会社でもco.jpを取得できますか？</h3><p>はい。合同会社はco.jpの登録対象です。個人事業主は対象に含まれないため、jpやcomなどを検討します（<a class="link" href="https://jprs.jp/about/jp-dom/spec/">JPRS：登録対象</a>）。</p>
<h3>複数のドメインを取得したほうがよいですか？</h3><p>ブランド保護の必要性と予算に応じて判断しましょう。候補を増やすほど更新費用や管理の負担も増えます。同じサイトへの入口として使う場合は主に利用するドメインを決め、ほかから転送する方法があります（<a class="link" href="https://developers.google.com/search/help/crawling-index-faq?hl=ja">Google：クロールとインデックス登録に関するFAQ</a>）。</p>
<h3>ホームページとメールは同じドメインがよいですか？</h3><p>統一感や案内のしやすさを重視するなら、同じドメインを使うと分かりやすくなります。既存メールの運用やグループ会社の方針も確認して決めましょう。Webとメールで別のサービスを使う場合も、必要なDNS設定を確認します。</p>`],
['summary', '長く使える名前と管理体制で選ぼう', `
<p>国内で登記している会社の公式サイトにはco.jp、国内向けブランドや個人事業にはjp、海外向けの事業にはcomなどが候補になります。</p><p>種類だけでSEOの成果が決まるわけではありません。会社とのつながりが分かり、伝えやすく、長く使える名前を選びましょう。取得先の更新料金や登録名義も確認し、担当者が変わっても管理できる体制を整えることが大切です。</p><p>次のステップは<a class="link" href="guide-domain-registrar.html">ドメイン取得サービスの比較</a>へ。取得後の設定は<a class="link" href="guide-domain-cloudflare.html">お名前.comのドメインをCloudflareで使う手順</a>も参考にしてください。</p>`]
];
let template = read('guide-domain-registrar.html');
template = template.replace(/<title>.*?<\/title>/, `<title>${title} | ＹＫプランニング</title>`)
 .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${description}">`)
 .replace(/\s*<!-- Social sharing -->[\s\S]*?<!-- \/Social sharing -->/, '\n  <link rel="canonical" href="https://yk-planning.jp/guide-company-domain">')
 .replace(/<h1>[\s\S]*?<\/h1>/, '<h1>企業のドメインの選び方<br>co.jp・jp・com、どれがよい？</h1>')
 .replace(/(<h1>[\s\S]*?<\/h1>\s*)<p>[\s\S]*?<\/p>/, '$1<p>会社のホームページとメールに長く使う名前。種類の違い、名前の決め方、取得後の管理までまとめました。</p>');
const body = `<article class="article">
<a class="back link" href="seo.html">← SEOガイド（記事一覧）</a>
<p class="meta">公開日：<time datetime="2026-11-02">2026年11月2日</time></p>
<p>会社のホームページを作るとき、「ドメインは何を選べばよいのか」と迷う方は少なくありません。ドメインはURLだけでなく、会社のメールアドレスにも使うものです。名刺や会社案内に掲載した後は変更の影響も大きいため、取得時の料金だけで決めず、事業に合う種類と管理方法を選びましょう。</p>
<div class="answer"><p><strong>迷ったときの目安</strong></p><ul><li>国内で登記している会社の公式サイト → <strong>co.jp</strong></li><li>国内向けブランド・個人事業 → <strong>jp</strong></li><li>海外向け・国を限定しないブランド → <strong>com</strong></li></ul></div>
<nav class="toc" aria-label="目次"><b>目次</b><ol>${sections.map(([id, heading])=>`<li><a href="#${id}">${heading}</a></li>`).join('\n')}</ol></nav>
${sections.map(([id,heading,html])=>`<h2 id="${id}">${heading}</h2>\n${html}`).join('\n')}
</article>`;
template = template.replace(/<article class="article">[\s\S]*?<\/article>/, body);
write(file, template);
let registrar = read('guide-domain-registrar.html');
const marker = '      <nav class="toc" aria-label="目次">';
if (!registrar.includes(marker)) throw new Error('Missing registrar marker');
registrar = registrar.replace(marker, '      <div class="note tip"><b>種類で迷っている方へ</b>企業の公式サイトにはco.jp・jp・comのどれがよい？登録条件や名前の決め方は、<a class="link" href="guide-company-domain.html">企業のドメインの選び方</a>で解説しています。</div>\n\n' + marker);
write('guide-domain-registrar.html', registrar);
let seo = read('seo.html');
seo = seo.replace('<ul class="articles">', `<ul class="articles">\n        <li><a href="${file}"><b>${title}</b><span>企業の公式サイトに合うドメインの種類、名前の決め方、SEOとの関係、名義と更新の管理を解説します。</span></a></li>`);
write('seo.html', seo);
let sitemap = read('sitemap.xml');
for (const slug of ['guide-domain-registrar', 'seo']) {
 const pattern = new RegExp('(<loc>https://yk-planning.jp/' + slug + '</loc>\\s*<lastmod>)[^<]+');
 sitemap = sitemap.replace(pattern, '$12026-11-02');
}
sitemap = sitemap.replace('</urlset>', '  <url>\n    <loc>https://yk-planning.jp/guide-company-domain</loc>\n    <lastmod>2026-11-02</lastmod>\n  </url>\n</urlset>');
write('sitemap.xml', sitemap);
let readme = read('README.md');
readme = readme.replace('| `guide-domain-registrar.html`', '| `guide-company-domain.html` | 記事：企業のドメインの選び方（co.jp・jp・comの違い、SEO、名義と更新の管理） |\n| `guide-domain-registrar.html`');
write('README.md', readme);
console.log('Added company domain article and updated 4 related files.');
