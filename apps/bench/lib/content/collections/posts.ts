import { createCollection } from "@acdh-oeaw/content-lib";
import { compile } from "@mdx-js/mdx";
import type { MDXContent } from "mdx/types";
import withGfm from "remark-gfm";
import { read } from "to-vfile";
import * as v from "valibot";
import { matter } from "vfile-matter";

export const posts = createCollection({
	name: "posts",
	directory: "./content/posts/",
	include: ["*/index.md"],
	async read(item) {
		const vfile = await read(item.absoluteFilePath);
		matter(vfile, { strip: true });
		const metadata = v.parse(
			v.object({
				title: v.pipe(v.string(), v.nonEmpty()),
				authors: v.pipe(v.array(v.pipe(v.string(), v.nonEmpty())), v.minLength(1)),
			}),
			vfile.data.matter,
		);
		const content = String(vfile);
		return { content, metadata };
	},
	async transform(data, item, context) {
		const vfile = await compile(
			{ path: item.filePath, value: data.content },
			{
				format: "md",
				jsx: true,
				remarkPlugins: [withGfm],
			},
		);
		const metadata = data.metadata;
		const content = String(vfile);
		const mdxModule = context.createJavaScriptImport<MDXContent>(content);
		return { content: mdxModule, metadata, id: item.id };
	},
});
