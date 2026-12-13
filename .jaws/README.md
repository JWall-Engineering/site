# Main site publishing

The `main-site` deployment publishes the tagged Astro `dist/` as the
`site` artifact. Core reads it as `site/`. PR plans and previews still use
the separate [V1 hosting declaration](../jaws.yaml).

Keep [project.hcl](project.hcl) as the only Core declaration. The workflow
reads its committed bytes at the caller revision and uploads one flat
`project.hcl` in the separate `project` artifact. Older tags need only
supply the build. Keep configuration and links out of the build directory.
Run `bash .jaws/test-project.sh` from a clean checkout to test packaging,
the former root layout and rejection of conflicting declarations.

The [release workflow](../.github/workflows/release.yml) retains
the protected publisher. Read-only verification uses `check-only` and
`v1.32.2`. Other releases need their own reviewed plan. Check additions,
replacements and removals against the last verified ownership record.
